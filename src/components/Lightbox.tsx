import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPlate } from '../types';
import { MediaPlate } from './MediaPlate';

interface LightboxProps {
  plates: GalleryPlate[];
  activePlate: GalleryPlate | null;
  onSelectPlate: (plate: GalleryPlate) => void;
  onClose: () => void;
}

export function Lightbox({
  plates,
  activePlate,
  onSelectPlate,
  onClose,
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
          src={activePlate.imagePath}
          alt={activePlate.imageAlt}
          dark
          eager
          objectPosition={
            activePlate.slotId === 'gallery-corner' ||
            activePlate.slotId === 'gallery-community' ||
            activePlate.slotId === 'gallery-table'
              ? 'top'
              : 'center'
          }
          className={
            activePlate.aspect === 'landscape'
              ? 'aspect-[4/3] w-full max-w-3xl max-h-[68vh]'
              : 'aspect-[3/4] w-full max-w-[min(28rem,51vh)]'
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

        <span className="hidden text-xs tabular-nums text-[#D8C9B8]/75 sm:block">
          {currentIndex + 1} / {plates.length} · Desi Dhaage, Kota
        </span>
      </div>
    </div>
  );
}
