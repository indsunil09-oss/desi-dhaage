import { useEffect } from 'react';
import { Trash2, Upload, X } from 'lucide-react';
import { PHOTO_SLOTS } from '../data/photoSlots';
import type { LocalPhotoEntry } from '../hooks/useLocalPhotos';

interface PhotoChecklistModalProps {
  open: boolean;
  previews: Record<string, LocalPhotoEntry>;
  onClose: () => void;
  onUploadFile: (slotId: string, file: File) => void;
  onClearPreview: (slotId: string) => void;
  onClearAll: () => void;
}

export function PhotoChecklistModal({
  open,
  previews,
  onClose,
  onUploadFile,
  onClearPreview,
  onClearAll,
}: PhotoChecklistModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const previewCount = Object.keys(previews).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29221F]/70 p-4 backdrop-blur-[2px] sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-4xl flex-col bg-[#F7F3EC] text-[#29221F]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#D8C9B8] p-6 sm:px-8">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#9E7F55] uppercase">
              Strict Photo Source Compliance
            </p>
            <h2
              id="checklist-title"
              className="font-editorial mt-1.5 text-3xl font-normal text-[#29221F]"
            >
              Google Maps Photograph Slots
            </h2>
            <p className="mt-2 max-w-[60ch] text-xs leading-relaxed text-[#62554D]">
              Save verified photographs from the official Desi Dhaage Google Maps
              listing into <code className="text-[#29221F]">public/images/google-maps/</code>{' '}
              using the exact filenames below, then run <code className="text-[#29221F]">npm run build</code>.
              You can also preview files locally inside this browser session.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo checklist"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8C9B8] text-[#29221F] transition-colors hover:bg-[#EFE9DF]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Summary Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8C9B8] bg-[#EFE9DF] px-6 py-3 text-xs sm:px-8">
          <span className="tabular-nums text-[#433833]">
            {PHOTO_SLOTS.length} total slots · {previewCount} locally previewed in this session
          </span>
          {previewCount > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 font-medium text-[#29221F] underline underline-offset-4 hover:text-[#9E7F55]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear session previews</span>
            </button>
          )}
        </div>

        {/* Scrollable Slot Table */}
        <div className="overflow-y-auto px-6 py-4 sm:px-8">
          <div className="divide-y divide-[#D8C9B8]/80">
            {PHOTO_SLOTS.map((slot) => {
              const entry = previews[slot.id];
              return (
                <div
                  key={slot.id}
                  className="grid grid-cols-1 items-center gap-3 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="sm:col-span-5">
                    <p className="text-[11px] tracking-[0.12em] text-[#9E7F55] uppercase">
                      {slot.plateLabel} · {slot.aspectLabel}
                    </p>
                    <p className="font-editorial text-lg font-medium text-[#29221F]">
                      {slot.section}
                    </p>
                    <p className="mt-0.5 text-xs text-[#62554D]">
                      {slot.requirement}
                    </p>
                  </div>

                  <div className="sm:col-span-4">
                    <code className="block truncate text-xs text-[#29221F]">
                      {slot.filename}
                    </code>
                    <p className="mt-0.5 text-[11px] text-[#62554D]">
                      {entry ? `Previewing: ${entry.fileName}` : 'Slot awaiting upload'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 sm:col-span-3 sm:justify-end">
                    <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[#29221F] px-3 py-1.5 text-[11px] font-medium tracking-[0.1em] text-[#29221F] uppercase transition-colors hover:bg-[#29221F] hover:text-[#F7F3EC]">
                      <Upload className="h-3 w-3" aria-hidden="true" />
                      <span>{entry ? 'Replace' : 'Preview'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onUploadFile(slot.id, file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    {entry && (
                      <button
                        type="button"
                        onClick={() => onClearPreview(slot.id)}
                        aria-label={`Remove preview for ${slot.filename}`}
                        className="inline-flex h-9 w-9 items-center justify-center border border-[#D8C9B8] text-[#433833] hover:border-[#29221F] hover:text-[#29221F]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
