import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { BUSINESS_CONFIG } from '../config/business';

export interface GooglePhotoAttribution {
  displayName: string;
  uri?: string;
}

export interface GooglePlacePhotoItem {
  id: string;
  uri: string;
  widthPx: number;
  heightPx: number;
  orientation: 'landscape' | 'portrait' | 'square';
  attributions: GooglePhotoAttribution[];
  googleMapsURI?: string;
}

export interface GooglePlaceDetailsInfo {
  id: string;
  displayName: string;
  formattedAddress?: string;
  googleMapsURI?: string;
  location?: { lat: number; lng: number };
}

export interface UseGoogleMapsPhotosResult {
  status: 'idle' | 'loading' | 'loaded' | 'empty' | 'error';
  errorMessage: string | null;
  photos: GooglePlacePhotoItem[];
  placeInfo: GooglePlaceDetailsInfo | null;
  retry: () => void;
}

function isQuotaError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const record = err as { status?: unknown; code?: unknown; message?: unknown };
  const statusStr = String(record.status ?? '');
  const codeStr = String(record.code ?? '');
  const msgStr = String(record.message ?? '');
  return (
    statusStr === 'RESOURCE_EXHAUSTED' ||
    statusStr === 'OVER_QUERY_LIMIT' ||
    codeStr === '429' ||
    msgStr.includes('RESOURCE_EXHAUSTED') ||
    msgStr.includes('OVER_QUERY_LIMIT') ||
    msgStr.includes('Quota') ||
    msgStr.includes('429')
  );
}

/**
 * Fetches live photographs and verified listing details for Desi Dhaage
 * directly from the official Google Maps Places API (New) — Place.searchByText.
 *
 * Photo URIs are NOT cached persistently in storage (fetched fresh each session)
 * to comply with Google Maps Platform Terms of Service §3.2.3(b).
 */
export function useGoogleMapsPhotos(enabled: boolean): UseGoogleMapsPhotosResult {
  const placesLibrary = useMapsLibrary('places');

  const [status, setStatus] = useState<UseGoogleMapsPhotosResult['status']>(
    enabled ? 'loading' : 'idle',
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [photos, setPhotos] = useState<GooglePlacePhotoItem[]>([]);
  const [placeInfo, setPlaceInfo] = useState<GooglePlaceDetailsInfo | null>(null);
  const [retryCounter, setRetryCounter] = useState(0);

  const inFlightRef = useRef<{
    key: string;
    promise: Promise<void>;
  } | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  const queryText = `${BUSINESS_CONFIG.brandName}, ${BUSINESS_CONFIG.neighbourhood}, ${BUSINESS_CONFIG.city}`;
  const requestKey = `${queryText}|attempt:${retryCounter}`;

  useEffect(() => {
    if (!enabled) {
      setStatus('idle');
      return;
    }

    if (!placesLibrary) {
      setStatus('loading');
      return;
    }

    if (lastFetchedKeyRef.current === requestKey) {
      return;
    }

    let cancelled = false;

    const runSearch = async () => {
      setStatus('loading');
      setErrorMessage(null);

      try {
        const { Place } = placesLibrary;
        const { places } = await Place.searchByText({
          textQuery: queryText,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'photos',
            'googleMapsURI',
          ],
          language: 'en-IN',
          region: 'in',
          maxResultCount: 5,
        });

        if (cancelled) return;

        if (!places || places.length === 0) {
          lastFetchedKeyRef.current = requestKey;
          setPhotos([]);
          setPlaceInfo(null);
          setStatus('empty');
          return;
        }

        // Prefer the listing matching "Desi Dhaage" in Kota / Talwandi
        type PlaceAttr = { displayName?: string | null; uri?: string | null };
        type PlacePhotoObj = {
          widthPx?: number | null;
          heightPx?: number | null;
          authorAttributions?: PlaceAttr[] | null;
          googleMapsURI?: string | null;
          getURI: (opts: { maxWidth?: number; maxHeight?: number }) => string;
        };
        type PlaceObj = {
          id: string;
          displayName?: string | null;
          formattedAddress?: string | null;
          googleMapsURI?: string | null;
          location?: { lat: () => number; lng: () => number } | null;
          photos?: PlacePhotoObj[] | null;
        };

        const placeList = places as unknown as PlaceObj[];
        const matchedPlace =
          placeList.find((p: PlaceObj) => {
            const name = (p.displayName ?? '').toLowerCase();
            const addr = (p.formattedAddress ?? '').toLowerCase();
            return (
              name.includes('desi') &&
              name.includes('dhaage') &&
              (addr.includes('kota') || addr.includes('talwandi'))
            );
          }) ||
          placeList.find((p: PlaceObj) => {
            const name = (p.displayName ?? '').toLowerCase();
            return name.includes('desi') && name.includes('dhaage');
          }) ||
          placeList[0];

        const loc = matchedPlace.location
          ? {
              lat: matchedPlace.location.lat(),
              lng: matchedPlace.location.lng(),
            }
          : undefined;

        const nextPlaceInfo: GooglePlaceDetailsInfo = {
          id: matchedPlace.id,
          displayName: matchedPlace.displayName || BUSINESS_CONFIG.brandName,
          formattedAddress: matchedPlace.formattedAddress ?? undefined,
          googleMapsURI: matchedPlace.googleMapsURI ?? undefined,
          location: loc,
        };

        const rawPhotos: PlacePhotoObj[] = matchedPlace.photos ?? [];
        const mappedPhotos: GooglePlacePhotoItem[] = rawPhotos
          .map((photo: PlacePhotoObj, index: number) => {
            const widthPx = photo.widthPx ?? 0;
            const heightPx = photo.heightPx ?? 0;
            const ratio = heightPx > 0 ? widthPx / heightPx : 1;
            const orientation: GooglePlacePhotoItem['orientation'] =
              ratio > 1.12 ? 'landscape' : ratio < 0.89 ? 'portrait' : 'square';

            const attributions: GooglePhotoAttribution[] = (
              photo.authorAttributions ?? []
            )
              .filter((attr: PlaceAttr) => Boolean(attr.displayName))
              .map((attr: PlaceAttr) => ({
                displayName: attr.displayName || 'Google Maps contributor',
                uri: attr.uri ?? undefined,
              }));

            return {
              id: `gmp-photo-${index}`,
              uri: photo.getURI({ maxWidth: 1400, maxHeight: 1600 }),
              widthPx,
              heightPx,
              orientation,
              attributions,
              googleMapsURI:
                photo.googleMapsURI ?? matchedPlace.googleMapsURI ?? undefined,
            };
          })
          .filter((item: GooglePlacePhotoItem) => Boolean(item.uri));

        lastFetchedKeyRef.current = requestKey;
        setPlaceInfo(nextPlaceInfo);
        setPhotos(mappedPhotos);
        setStatus(mappedPhotos.length > 0 ? 'loaded' : 'empty');
      } catch (err) {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;

        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          setErrorMessage('Google Maps photo quota reached.');
        } else {
          setErrorMessage(
            'Unable to retrieve Google Maps listing photos right now.',
          );
        }
        setStatus('error');
      } finally {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
      }
    };

    if (inFlightRef.current?.key !== requestKey) {
      inFlightRef.current = {
        key: requestKey,
        promise: runSearch(),
      };
    }

    return () => {
      cancelled = true;
    };
  }, [enabled, placesLibrary, queryText, requestKey]);

  const retry = useCallback(() => {
    lastFetchedKeyRef.current = null;
    setRetryCounter((prev) => prev + 1);
  }, []);

  return useMemo(
    () => ({
      status,
      errorMessage,
      photos,
      placeInfo,
      retry,
    }),
    [status, errorMessage, photos, placeInfo, retry],
  );
}

/**
 * Picks verified Google Maps listing photos for every editorial slot while
 * respecting container orientation (landscape for 4:3 frames, portrait for
 * 3:4 / 4:5 frames). Returns undefined when no live photo is available so
 * empty editorial plates stay honest and free of stock/AI substitutes.
 */
export function buildSlotPhotoMap(
  photos: GooglePlacePhotoItem[],
): Record<string, GooglePlacePhotoItem> {
  const result: Record<string, GooglePlacePhotoItem> = {};
  if (photos.length === 0) return result;

  const portraits = photos.filter(
    (p) => p.orientation === 'portrait' || p.orientation === 'square',
  );
  const landscapes = photos.filter(
    (p) => p.orientation === 'landscape' || p.orientation === 'square',
  );

  const pickFrom = (pool: GooglePlacePhotoItem[], idx: number): GooglePlacePhotoItem => {
    const source = pool.length > 0 ? pool : photos;
    return source[idx % source.length];
  };

  // Hero & About (portrait-first)
  result['hero-boutique'] = pickFrom(portraits, 0);
  result['boutique-interior'] = pickFrom(
    portraits.length > 1 ? portraits : photos,
    1,
  );

  // Gallery plates (matched to container orientation)
  const galleryOrder: Array<{ slotId: string; aspect: 'landscape' | 'portrait' }> = [
    { slotId: 'gallery-exterior', aspect: 'landscape' },
    { slotId: 'gallery-racks', aspect: 'portrait' },
    { slotId: 'gallery-interior-wide', aspect: 'landscape' },
    { slotId: 'gallery-display-detail', aspect: 'portrait' },
    { slotId: 'gallery-corner', aspect: 'landscape' },
    { slotId: 'gallery-seasonal', aspect: 'portrait' },
  ];

  let landIdx = 0;
  let portIdx = 0;
  for (const plate of galleryOrder) {
    if (plate.aspect === 'landscape') {
      result[plate.slotId] = pickFrom(landscapes, landIdx);
      landIdx += 1;
    } else {
      result[plate.slotId] = pickFrom(portraits, portIdx);
      portIdx += 1;
    }
  }

  // Collections (6 categories)
  const collectionSlots = [
    'collection-kurtis',
    'collection-coords',
    'collection-dresses',
    'collection-ethnic',
    'collection-shirts',
    'collection-new-arrivals',
  ];
  collectionSlots.forEach((slotId, idx) => {
    result[slotId] = photos[idx % photos.length];
  });

  // Catalogue pieces (6 editable slots)
  const productSlots = [
    'product-01',
    'product-02',
    'product-03',
    'product-04',
    'product-05',
    'product-06',
  ];
  productSlots.forEach((slotId, idx) => {
    // Offset slightly so cards look varied alongside collections
    result[slotId] = photos[(idx + 1) % photos.length];
  });

  return result;
}
