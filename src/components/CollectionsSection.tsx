import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import type { GooglePlacePhotoItem } from '../hooks/useGoogleMapsPhotos';
import type { LocalPhotoEntry } from '../hooks/useLocalPhotos';
import { MediaPlate } from './MediaPlate';

interface CollectionsSectionProps {
  activeCategory: string;
  onSelectCategory: (slug: string, shouldScroll?: boolean) => void;
  previews: Record<string, LocalPhotoEntry>;
  googlePhotosBySlot: Record<string, GooglePlacePhotoItem>;
  isLoadingGoogle?: boolean;
  onUploadFile?: (slotId: string, file: File) => void;
  onClearPreview?: (slotId: string) => void;
}

export function CollectionsSection({
  activeCategory,
  onSelectCategory,
  previews,
  googlePhotosBySlot,
  isLoadingGoogle,
  onUploadFile,
  onClearPreview,
}: CollectionsSectionProps) {
  return (
    <section
      id="collections"
      className="scroll-mt-20 border-b border-[#D8C9B8] bg-[#F7F3EC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 border-b border-[#D8C9B8] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#9E7F55] uppercase">
              Collections
            </p>
            <h2 className="font-editorial text-balance mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] text-[#29221F]">
              Curated Wardrobe Categories
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm leading-relaxed text-[#62554D]">
            Explore core categories currently noted for Desi Dhaage. Categories
            and photographs are cleanly structured so the boutique can edit or
            reorder them anytime.
          </p>
        </div>

        {/* Clean underline category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter collections"
          className="mt-8 flex items-center gap-6 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onSelectCategory('all', false)}
            className={`min-h-[40px] border-b-2 pb-2 text-[12px] font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
              activeCategory === 'all'
                ? 'border-[#29221F] text-[#29221F]'
                : 'border-transparent text-[#62554D] hover:text-[#29221F]'
            }`}
          >
            All Categories
          </button>
          {COLLECTIONS.map((col) => {
            const isSelected = activeCategory === col.slug;
            return (
              <button
                key={col.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(col.slug, false)}
                className={`min-h-[40px] border-b-2 pb-2 text-[12px] font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                  isSelected
                    ? 'border-[#29221F] text-[#29221F]'
                    : 'border-transparent text-[#62554D] hover:text-[#29221F]'
                }`}
              >
                {col.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Collections Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((collection, idx) => {
            const isHighlighted =
              activeCategory === 'all' || activeCategory === collection.slug;
            const gPhoto = googlePhotosBySlot[collection.slotId];
            return (
              <article
                key={collection.id}
                className={`flex flex-col transition-opacity duration-200 ${
                  isHighlighted ? 'opacity-100' : 'opacity-45 hover:opacity-85'
                }`}
              >
                <MediaPlate
                  slotId={collection.slotId}
                  src={collection.imagePath}
                  previewUrl={previews[collection.slotId]?.url}
                  googlePhotoUrl={gPhoto?.uri}
                  attributions={gPhoto?.attributions}
                  isLoadingGoogle={isLoadingGoogle}
                  alt={collection.imageAlt}
                  plateLabel={`Collection ${String(idx + 1).padStart(2, '0')}`}
                  aspectLabel="3:4"
                  title={collection.title}
                  filename={`${collection.slotId}.jpg`}
                  onUploadFile={onUploadFile}
                  onClearPreview={onClearPreview}
                  onClick={() => onSelectCategory(collection.slug, true)}
                  className="aspect-[3/4] w-full"
                />

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-editorial text-2xl font-medium text-[#29221F]">
                      {collection.title}
                    </h3>
                    <span className="text-[11px] tabular-nums tracking-[0.1em] text-[#62554D]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#433833]">
                    {collection.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectCategory(collection.slug, true)}
                    className="mt-4 inline-flex min-h-[40px] w-fit items-center gap-2 border-b border-[#C5A77D] pb-1 text-[12px] font-medium tracking-[0.12em] text-[#29221F] uppercase transition-colors hover:border-[#29221F] hover:text-[#9E7F55]"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
