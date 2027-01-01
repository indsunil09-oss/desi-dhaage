import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { GooglePlacePhotoItem } from '../hooks/useGoogleMapsPhotos';
import type { LocalPhotoEntry } from '../hooks/useLocalPhotos';
import type { GalleryPlate } from '../types';
import { MediaPlate } from './MediaPlate';

interface LightboxProps {
  plates: GalleryPlate[];
  activePlate: GalleryPlate | null;
  previews: Record<string, LocalPhotoEntry>;
  googlePhotosBySlot: Record<string, GooglePlacePhotoItem>;
  onSelectPlate: (plate: GalleryPlate) => void;
  onClose: () => void;
  onUploadFile?: (slotId: string, file: File) => void;
  onClearPreview?: (slotId: string) => void;
}

export function Lightbox({
  plates,
  activePlate,
  previews,
  googlePhotosBySlot,
  onSelectPlate,
  onClose,
  onUploadFile,
  onClearPreview,
}: LightboxProps) {
  const currentIndex = activePlate
    ? plates.findIndex((p) => p.id === activePlate.id)
    : -1;

  const goPrev = () => {
    if (currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + plates.length) % plates.length;
    onSelectPlate(plates[prevIdx]);
  };

  const goNext = () => {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % plates.length;
    onSelectPlate(plates[nextIdx]);
  };

  useEffect(() => {
    if (!activePlate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  if (!activePlate) return null;

  const activeGooglePhoto = googlePhotosBySlot[activePlate.slotId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activePlate.title} gallery view`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1B1614]/95 p-4 text-[#F7F3EC] sm:p-8"
    >
      {/* Top Bar */}
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-[11px] font-medium tracking-[0.16em] text-[#C5A77D] uppercase">
          {activePlate.plateNumber} · {activePlate.subject}
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#C5A77D]/40 text-[#F7F3EC] transition-colors hover:border-[#F7F3EC] hover:bg-[#F7F3EC]/10"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Plate + Navigation */}
      <div
        className="relative mx-auto my-6 flex w-full max-w-5xl flex-1 items-center justify-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous gallery plate"
          className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[#C5A77D]/35 text-[#F7F3EC] transition-colors hover:border-[#C5A77D] hover:bg-[#C5A77D]/10 sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <MediaPlate
          slotId={activePlate.slotId}
          src={activePlate.imagePath}
          previewUrl={previews[activePlate.slotId]?.url}
          googlePhotoUrl={activeGooglePhoto?.uri}
          attributions={activeGooglePhoto?.attributions}
          alt={activePlate.imageAlt}
          plateLabel={activePlate.plateNumber}
          aspectLabel={activePlate.aspect === 'landscape' ? '4:3' : '3:4'}
          title={activePlate.title}
          filename={`${activePlate.slotId}.jpg`}
          dark
          onUploadFile={onUploadFile}
          onClearPreview={onClearPreview}
          className={
            activePlate.aspect === 'landscape'
              ? 'aspect-[4/3] w-full max-w-3xl max-h-[65vh]'
              : 'aspect-[3/4] h-full max-h-[65vh] w-full max-w-md'
          }
        />

        <button
          type="button"
          onClick={goNext}
          aria-label="Next gallery plate"
          className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[#C5A77D]/35 text-[#F7F3EC] transition-colors hover:border-[#C5A77D] hover:bg-[#C5A77D]/10 sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Caption & Mobile Controls */}
      <div
        className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 border-t border-[#F7F3EC]/15 pt-4 sm:flex-row sm:items-end"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="font-editorial text-2xl font-normal text-[#F7F3EC]">
            {activePlate.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#D8C9B8]/85">
            {activePlate.caption}
          </p>
        </div>

        <div className="flex items-center gap-3 self-end sm:hidden">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous plate"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#C5A77D]/40 text-[#F7F3EC]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="text-xs tabular-nums text-[#D8C9B8]">
            {currentIndex + 1} / {plates.length}
          </span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next plate"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#C5A77D]/40 text-[#F7F3EC]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="hidden items-center gap-4 text-xs tabular-nums text-[#D8C9B8]/75 sm:flex">
          {activeGooglePhoto?.googleMapsURI && (
            <a
              href={activeGooglePhoto.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#C5A77D] underline underline-offset-4 hover:text-[#F7F3EC]"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
          <span>
            {currentIndex + 1} / {plates.length} · Desi Dhaage Google Maps Listing
          </span>
        </div>
      </div>
    </div>
  );
}
