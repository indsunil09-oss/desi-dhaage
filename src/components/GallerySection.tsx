import { useState } from 'react';
import { Expand, ExternalLink, RefreshCw } from 'lucide-react';
import { GALLERY_PLATES } from '../data/gallery';
import type {
  GooglePlacePhotoItem,
  UseGoogleMapsPhotosResult,
} from '../hooks/useGoogleMapsPhotos';
import type { LocalPhotoEntry } from '../hooks/useLocalPhotos';
import type { GalleryPlate } from '../types';
import { MediaPlate } from './MediaPlate';

interface GallerySectionProps {
  onOpenLightbox: (plate: GalleryPlate) => void;
  onOpenChecklist: () => void;
  previews: Record<string, LocalPhotoEntry>;
  googlePhotosBySlot: Record<string, GooglePlacePhotoItem>;
  googleStatus: UseGoogleMapsPhotosResult['status'];
  googlePhotoCount: number;
  googleMapsUrl?: string;
  googleErrorMessage?: string | null;
  onRetryGoogle?: () => void;
  onUploadFile?: (slotId: string, file: File) => void;
  onClearPreview?: (slotId: string) => void;
}

const SUBJECT_FILTERS: Array<'All' | GalleryPlate['subject']> = [
  'All',
  'Exterior',
  'Interior',
  'Displays',
  'Collection',
];

export function GallerySection({
  onOpenLightbox,
  onOpenChecklist,
  previews,
  googlePhotosBySlot,
  googleStatus,
  googlePhotoCount,
  googleMapsUrl,
  googleErrorMessage,
  onRetryGoogle,
  onUploadFile,
  onClearPreview,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<'All' | GalleryPlate['subject']>('All');

  const visiblePlates =
    filter === 'All'
      ? GALLERY_PLATES
      : GALLERY_PLATES.filter((plate) => plate.subject === filter);

  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-b border-[#D8C9B8] bg-[#F7F3EC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col gap-6 border-b border-[#D8C9B8] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#9E7F55] uppercase">
              Boutique Gallery
            </p>
            <h2 className="font-editorial text-balance mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] text-[#29221F]">
              Inside the Talwandi Store
            </h2>
          </div>

          <div className="flex flex-col gap-2 lg:items-end">
            <p className="max-w-[46ch] text-sm leading-relaxed text-[#62554D] lg:text-right">
              {googleStatus === 'loaded' && googlePhotoCount > 0
                ? `Displaying ${googlePhotoCount} live photograph${googlePhotoCount === 1 ? '' : 's'} fetched directly from Desi Dhaage’s Google Maps listing.`
                : googleStatus === 'loading'
                  ? 'Fetching live photographs from Desi Dhaage’s Google Maps listing…'
                  : googleStatus === 'error'
                    ? googleErrorMessage || 'Could not load Google Maps photographs right now.'
                    : 'Reserved exclusively for verified photographs from Desi Dhaage’s official Google Maps listing.'}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              {googleStatus === 'error' && onRetryGoogle && (
                <button
                  type="button"
                  onClick={onRetryGoogle}
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.1em] text-[#29221F] uppercase underline decoration-[#C5A77D] underline-offset-4 hover:text-[#9E7F55]"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Retry</span>
                </button>
              )}

              {googleMapsUrl && (
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.1em] text-[#29221F] uppercase underline decoration-[#C5A77D] underline-offset-4 hover:text-[#9E7F55]"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={onOpenChecklist}
                className="w-fit text-[12px] font-medium tracking-[0.1em] text-[#29221F] uppercase underline decoration-[#C5A77D] underline-offset-4 transition-colors hover:text-[#9E7F55]"
              >
                Photo checklist
              </button>
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Filter gallery by subject"
          className="mt-8 flex items-center gap-6 overflow-x-auto pb-2"
        >
          {SUBJECT_FILTERS.map((subject) => (
            <button
              key={subject}
              type="button"
              role="tab"
              aria-selected={filter === subject}
              onClick={() => setFilter(subject)}
              className={`min-h-[40px] border-b-2 pb-2 text-[12px] font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                filter === subject
                  ? 'border-[#29221F] text-[#29221F]'
                  : 'border-transparent text-[#62554D] hover:text-[#29221F]'
              }`}
            >
              {subject}
            </button>
          ))}
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-12">
          {visiblePlates.map((plate, index) => {
            const gPhoto = googlePhotosBySlot[plate.slotId];
            const spanClass =
              filter === 'All'
                ? index % 4 === 0 || index % 4 === 3
                  ? 'md:col-span-7'
                  : 'md:col-span-5'
                : 'md:col-span-6';

            const aspectClass =
              filter === 'All'
                ? index % 4 === 0 || index % 4 === 3
                  ? 'aspect-[4/3]'
                  : 'aspect-[4/3] md:aspect-[4/4.3]'
                : plate.aspect === 'landscape'
                  ? 'aspect-[4/3]'
                  : 'aspect-[4/4.3]';

            return (
              <figure key={plate.id} className={`flex flex-col ${spanClass}`}>
                <MediaPlate
                  slotId={plate.slotId}
                  src={plate.imagePath}
                  previewUrl={previews[plate.slotId]?.url}
                  googlePhotoUrl={gPhoto?.uri}
                  attributions={gPhoto?.attributions}
                  isLoadingGoogle={googleStatus === 'loading'}
                  alt={plate.imageAlt}
                  plateLabel={plate.plateNumber}
                  aspectLabel={plate.aspect === 'landscape' ? '4:3' : '3:4'}
                  title={plate.title}
                  filename={`${plate.slotId}.jpg`}
                  onUploadFile={onUploadFile}
                  onClearPreview={onClearPreview}
                  onClick={() => onOpenLightbox(plate)}
                  className={`${aspectClass} w-full`}
                />

                <figcaption className="mt-4 flex items-start justify-between gap-4 border-t border-[#D8C9B8]/70 pt-3">
                  <div>
                    <p className="text-[11px] tracking-[0.14em] text-[#62554D] uppercase">
                      {plate.plateNumber} · {plate.subject}
                    </p>
                    <h3 className="font-editorial mt-1 text-xl font-medium text-[#29221F]">
                      {plate.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#62554D]">
                      {plate.caption}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLightbox(plate)}
                    aria-label={`Open ${plate.title} in lightbox`}
                    className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8C9B8] text-[#29221F] transition-colors hover:border-[#29221F] hover:bg-[#EFE9DF]"
                  >
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </button>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
