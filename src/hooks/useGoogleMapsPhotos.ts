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
  photoCount: number;
}

export interface GooglePlaceCandidate {
  id: string;
  displayName: string;
  formattedAddress?: string;
  photoCount: number;
}

export interface UseGoogleMapsPhotosResult {
  status: 'idle' | 'loading' | 'loaded' | 'empty' | 'error';
  errorMessage: string | null;
  photos: GooglePlacePhotoItem[];
  placeInfo: GooglePlaceDetailsInfo | null;
  candidates: GooglePlaceCandidate[];
  activeQuery: string;
  selectCandidate: (placeId: string) => void;
  searchWithQuery: (query: string) => void;
  retry: () => void;
}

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
  fetchFields?: (opts: { fields: string[] }) => Promise<unknown>;
};

const DEFAULT_QUERIES = [
  `${BUSINESS_CONFIG.brandName}, Talwandi, Kota, Rajasthan`,
  `${BUSINESS_CONFIG.brandName}, C-359, Swami Dayanand Saraswati Road, Kota`,
  `${BUSINESS_CONFIG.brandName} Kota Rajasthan`,
  `${BUSINESS_CONFIG.brandName} Sector 4 Talwandi Kota`,
];

function isQuotaError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const record = err as { status?: unknown; code?: unknown; message?: unknown };
  const combined = `${String(record.status ?? '')} ${String(record.code ?? '')} ${String(record.message ?? '')}`;
  return (
    combined.includes('RESOURCE_EXHAUSTED') ||
    combined.includes('OVER_QUERY_LIMIT') ||
    combined.includes('Quota') ||
    combined.includes('429')
  );
}

function scorePlaceMatch(place: PlaceObj): number {
  const name = (place.displayName ?? '').toLowerCase();
  const addr = (place.formattedAddress ?? '').toLowerCase();
  let score = 0;

  if (name.includes('desi') && name.includes('dhaage')) score += 100;
  else if (name.includes('desi') || name.includes('dhaage')) score += 35;

  if (addr.includes('talwandi')) score += 40;
  if (addr.includes('kota')) score += 30;
  if (addr.includes('324005') || addr.includes('swami dayanand')) score += 25;

  const photoCount = place.photos?.length ?? 0;
  score += Math.min(photoCount, 10) * 5;
  return score;
}

function extractPhotosFromPlace(place: PlaceObj): GooglePlacePhotoItem[] {
  const rawPhotos: PlacePhotoObj[] = place.photos ?? [];
  return rawPhotos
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

      // Size cleanly per orientation so images load fast and never exceed limits
      const uri =
        orientation === 'landscape'
          ? photo.getURI({ maxWidth: 1200 })
          : photo.getURI({ maxHeight: 1200 });

      return {
        id: `gmp-${place.id}-${index}`,
        uri,
        widthPx,
        heightPx,
        orientation,
        attributions,
        googleMapsURI: photo.googleMapsURI ?? place.googleMapsURI ?? undefined,
      };
    })
    .filter((item: GooglePlacePhotoItem) => Boolean(item.uri));
}

function extractPlaceInfo(
  place: PlaceObj,
  photoCount: number,
): GooglePlaceDetailsInfo {
  const loc = place.location
    ? {
        lat: place.location.lat(),
        lng: place.location.lng(),
      }
    : undefined;

  return {
    id: place.id,
    displayName: place.displayName || BUSINESS_CONFIG.brandName,
    formattedAddress: place.formattedAddress ?? undefined,
    googleMapsURI: place.googleMapsURI ?? undefined,
    location: loc,
    photoCount,
  };
}

/**
 * Fetches live photographs and verified listing details for Desi Dhaage
 * directly from the official Google Maps Places API (New).
 *
 * Photo URIs are NOT cached persistently (fetched fresh each session)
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
  const [candidates, setCandidates] = useState<GooglePlaceCandidate[]>([]);
  const [customQuery, setCustomQuery] = useState<string | null>(null);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [retryCounter, setRetryCounter] = useState(0);

  const inFlightRef = useRef<{
    key: string;
    promise: Promise<void>;
  } | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  const activeQuery = customQuery ?? DEFAULT_QUERIES[0];
  const requestKey = selectedPlaceId
    ? `place:${selectedPlaceId}|attempt:${retryCounter}`
    : `query:${activeQuery}|custom:${customQuery ? '1' : '0'}|attempt:${retryCounter}`;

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

    const applyPlace = async (target: PlaceObj) => {
      // Ensure photos & details are fully hydrated via fetchFields when available
      let hydrated: PlaceObj = target;
      if (
        (!target.photos || target.photos.length === 0) &&
        typeof target.fetchFields === 'function'
      ) {
        try {
          await target.fetchFields({
            fields: [
              'id',
              'displayName',
              'formattedAddress',
              'location',
              'photos',
              'googleMapsURI',
            ],
          });
          hydrated = target;
        } catch {
          // Keep existing search result fields if fetchFields fails
        }
      }

      if (cancelled) return;

      const mappedPhotos = extractPhotosFromPlace(hydrated);
      const nextInfo = extractPlaceInfo(hydrated, mappedPhotos.length);

      lastFetchedKeyRef.current = requestKey;
      setPlaceInfo(nextInfo);
      setPhotos(mappedPhotos);
      setStatus(mappedPhotos.length > 0 ? 'loaded' : 'empty');
    };

    const run = async () => {
      setStatus('loading');
      setErrorMessage(null);

      try {
        const { Place } = placesLibrary;

        // Direct Place ID selection when user picks another candidate
        if (selectedPlaceId) {
          const directPlace = new Place({
            id: selectedPlaceId,
          }) as unknown as PlaceObj;
          if (typeof directPlace.fetchFields === 'function') {
            await directPlace.fetchFields({
              fields: [
                'id',
                'displayName',
                'formattedAddress',
                'location',
                'photos',
                'googleMapsURI',
              ],
            });
          }
          if (cancelled) return;
          await applyPlace(directPlace);
          return;
        }

        // Try default queries in priority order until we get Desi Dhaage with photos
        const queriesToTry = customQuery ? [customQuery] : DEFAULT_QUERIES;
        const collectedById: Record<string, PlaceObj> = {};

        for (const q of queriesToTry) {
          if (cancelled) return;

          const { places } = await Place.searchByText({
            textQuery: q,
            fields: [
              'id',
              'displayName',
              'formattedAddress',
              'location',
              'photos',
              'googleMapsURI',
            ],
            language: 'en',
            region: 'in',
            maxResultCount: 5,
          });

          const list = (places ?? []) as unknown as PlaceObj[];
          for (const item of list) {
            if (!item?.id) continue;
            const prev = collectedById[item.id];
            if (
              !prev ||
              (item.photos?.length ?? 0) > (prev.photos?.length ?? 0)
            ) {
              collectedById[item.id] = item;
            }
          }

          // Stop early once we have a strong Desi Dhaage Kota match WITH photos
          const currentBest = Object.values(collectedById).sort(
            (a, b) => scorePlaceMatch(b) - scorePlaceMatch(a),
          )[0];
          if (
            currentBest &&
            scorePlaceMatch(currentBest) >= 100 &&
            (currentBest.photos?.length ?? 0) > 0
          ) {
            break;
          }
        }

        if (cancelled) return;

        const rankedPlaces = Object.values(collectedById).sort(
          (a, b) => scorePlaceMatch(b) - scorePlaceMatch(a),
        );

        setCandidates(
          rankedPlaces.map((p) => ({
            id: p.id,
            displayName: p.displayName || 'Unnamed listing',
            formattedAddress: p.formattedAddress ?? undefined,
            photoCount: p.photos?.length ?? 0,
          })),
        );

        if (rankedPlaces.length === 0) {
          lastFetchedKeyRef.current = requestKey;
          setPhotos([]);
          setPlaceInfo(null);
          setStatus('empty');
          return;
        }

        await applyPlace(rankedPlaces[0]);
      } catch (err) {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;

        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          setErrorMessage('Google Maps photo quota reached.');
        } else {
          const detail =
            err instanceof Error && err.message ? ` (${err.message})` : '';
          setErrorMessage(
            `Unable to retrieve Google Maps listing photos right now${detail}.`,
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
        promise: run(),
      };
    }

    return () => {
      cancelled = true;
    };
  }, [enabled, placesLibrary, customQuery, selectedPlaceId, requestKey]);

  const selectCandidate = useCallback((placeId: string) => {
    lastFetchedKeyRef.current = null;
    setSelectedPlaceId(placeId);
  }, []);

  const searchWithQuery = useCallback((query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    lastFetchedKeyRef.current = null;
    setSelectedPlaceId(null);
    setCustomQuery(trimmed);
  }, []);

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
      candidates,
      activeQuery,
      selectCandidate,
      searchWithQuery,
      retry,
    }),
    [
      status,
      errorMessage,
      photos,
      placeInfo,
      candidates,
      activeQuery,
      selectCandidate,
      searchWithQuery,
      retry,
    ],
  );
}

/**
 * Picks verified Google Maps listing photos for every editorial slot while
 * respecting container orientation (landscape for 4:3 frames, portrait for
 * 3:4 / 4:5 frames). Returns empty map when no live photo is available.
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

  const pickFrom = (
    pool: GooglePlacePhotoItem[],
    idx: number,
  ): GooglePlacePhotoItem => {
    const source = pool.length > 0 ? pool : photos;
    return source[idx % source.length];
  };

  result['hero-boutique'] = pickFrom(portraits, 0);
  result['boutique-interior'] = pickFrom(
    portraits.length > 1 ? portraits : photos,
    1,
  );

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

  const productSlots = [
    'product-01',
    'product-02',
    'product-03',
    'product-04',
    'product-05',
    'product-06',
  ];
  productSlots.forEach((slotId, idx) => {
    result[slotId] = photos[(idx + 1) % photos.length];
  });

  return result;
}
