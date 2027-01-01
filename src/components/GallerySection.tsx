import { useState } from 'react';
import { Expand, ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { GALLERY_PLATES } from '../data/gallery';
import type { GalleryPlate } from '../types';
import { MediaPlate } from './MediaPlate';

interface GallerySectionProps {
  onOpenLightbox: (plate: GalleryPlate) => void;
}

const SUBJECT_FILTERS: Array<'All' | GalleryPlate['subject']> = [
  'All',
  'Exterior',
  'Interior',
  'Displays',
  'Collection',
];

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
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
              Real photographs of Desi Dhaage’s storefront, two-level interior,
              handloom shelving, and community previews in Kota.
            </p>

            <a
              href={BUSINESS_CONFIG.links.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.1em] text-[#29221F] uppercase underline decoration-[#C5A77D] underline-offset-4 hover:text-[#9E7F55]"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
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

        {/* Asymmetrical Editorial Gallery Grid matched to each photo's natural aspect */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12">
          {visiblePlates.map((plate) => {
            const isPortrait = plate.aspect === 'portrait';
            const spanClass =
              filter === 'All'
                ? isPortrait
                  ? 'md:col-span-5'
                  : 'md:col-span-7'
                : 'md:col-span-6';

            const aspectClass = isPortrait
              ? 'aspect-[3/4] md:aspect-[4/5]'
              : 'aspect-[4/3]';

            const isPeopleShot =
              plate.slotId === 'gallery-corner' ||
              plate.slotId === 'gallery-community' ||
              plate.slotId === 'gallery-table';

            return (
              <figure key={plate.id} className={`flex flex-col ${spanClass}`}>
                <MediaPlate
                  src={plate.imagePath}
                  alt={plate.imageAlt}
                  objectPosition={isPeopleShot ? 'top' : 'center'}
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
