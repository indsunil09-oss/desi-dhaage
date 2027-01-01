import { useEffect, useState } from 'react';
import { MapPin, Search, Trash2, Upload, X } from 'lucide-react';
import { PHOTO_SLOTS } from '../data/photoSlots';
import type { UseGoogleMapsPhotosResult } from '../hooks/useGoogleMapsPhotos';
import type { LocalPhotoEntry } from '../hooks/useLocalPhotos';

interface PhotoChecklistModalProps {
  open: boolean;
  previews: Record<string, LocalPhotoEntry>;
  googleMapsData: UseGoogleMapsPhotosResult;
  mapsKeyConfigured: boolean;
  onClose: () => void;
  onUploadFile: (slotId: string, file: File) => void;
  onClearPreview: (slotId: string) => void;
  onClearAll: () => void;
}

export function PhotoChecklistModal({
  open,
  previews,
  googleMapsData,
  mapsKeyConfigured,
  onClose,
  onUploadFile,
  onClearPreview,
  onClearAll,
}: PhotoChecklistModalProps) {
  const [searchInput, setSearchInput] = useState(googleMapsData.activeQuery);

  useEffect(() => {
    setSearchInput(googleMapsData.activeQuery);
  }, [googleMapsData.activeQuery]);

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

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    googleMapsData.searchWithQuery(searchInput);
  };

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
        className="flex max-h-[90vh] w-full max-w-4xl flex-col bg-[#F7F3EC] text-[#29221F]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#D8C9B8] p-6 sm:px-8">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#9E7F55] uppercase">
              Google Maps Photo Source
            </p>
            <h2
              id="checklist-title"
              className="font-editorial mt-1.5 text-3xl font-normal text-[#29221F]"
            >
              Desi Dhaage Google Maps Listing & Slots
            </h2>
            <p className="mt-2 max-w-[62ch] text-xs leading-relaxed text-[#62554D]">
              Live photographs are pulled directly from Desi Dhaage’s Google Maps
              listing. You can switch listings below, search a different address,
              or drop verified photos into{' '}
              <code className="text-[#29221F]">public/images/google-maps/</code>.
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

        {/* Live Google Maps Search & Listing Diagnostics */}
        <div className="border-b border-[#D8C9B8] bg-[#FFFFFF] px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#29221F]">
              {!mapsKeyConfigured
                ? 'Google Maps API key not detected in this build.'
                : googleMapsData.status === 'loading'
                  ? 'Searching Google Maps for Desi Dhaage…'
                  : googleMapsData.status === 'loaded'
                    ? `Matched: ${googleMapsData.placeInfo?.displayName} · ${googleMapsData.photos.length} live photo(s) found`
                    : googleMapsData.status === 'error'
                      ? googleMapsData.errorMessage || 'Error querying Google Maps.'
                      : 'No photos returned for the matched listing.'}
            </span>

            {googleMapsData.placeInfo?.googleMapsURI && (
              <a
                href={googleMapsData.placeInfo.googleMapsURI}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.08em] text-[#29221F] uppercase underline decoration-[#C5A77D] underline-offset-4 hover:text-[#9E7F55]"
              >
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>Open listing</span>
              </a>
            )}
          </div>

          {mapsKeyConfigured && (
            <form
              onSubmit={handleSearchSubmit}
              className="mt-3 flex flex-col gap-2 sm:flex-row"
            >
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search Google Maps listing (e.g. Desi Dhaage Talwandi Kota)"
                className="min-h-[40px] flex-1 border border-[#D8C9B8] bg-[#F7F3EC] px-3 py-2 text-xs text-[#29221F] focus:border-[#29221F] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 bg-[#29221F] px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#F7F3EC] uppercase hover:bg-[#433833]"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Search Listing</span>
              </button>
            </form>
          )}

          {/* Candidate listings when Google returns multiple matches */}
          {googleMapsData.candidates.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {googleMapsData.candidates.map((cand) => {
                const isSelected = googleMapsData.placeInfo?.id === cand.id;
                return (
                  <button
                    key={cand.id}
                    type="button"
                    onClick={() => googleMapsData.selectCandidate(cand.id)}
                    className={`border px-2.5 py-1.5 text-left text-[11px] transition-colors ${
                      isSelected
                        ? 'border-[#29221F] bg-[#29221F] text-[#F7F3EC]'
                        : 'border-[#D8C9B8] bg-[#F7F3EC] text-[#29221F] hover:border-[#29221F]'
                    }`}
                  >
                    {cand.displayName} ({cand.photoCount} photos)
                  </button>
                );
              })}
            </div>
          )}

          {/* Thumbnail strip of live photos pulled from Google Maps */}
          {googleMapsData.photos.length > 0 && (
            <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1">
              {googleMapsData.photos.map((photo, i) => (
                <div
                  key={photo.id}
                  className="relative h-16 w-16 shrink-0 overflow-hidden border border-[#D8C9B8] bg-[#EFE9DF]"
                  title={`Google Maps photo ${i + 1} (${photo.widthPx}×${photo.heightPx})`}
                >
                  <img
                    src={photo.uri}
                    alt={`Desi Dhaage Google Maps photo ${i + 1}`}
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8C9B8] bg-[#EFE9DF] px-6 py-3 text-xs sm:px-8">
          <span className="tabular-nums text-[#433833]">
            {PHOTO_SLOTS.length} total slots · {googleMapsData.photos.length} live from Google Maps · {previewCount} local preview(s)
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
                      {entry
                        ? `Local preview: ${entry.fileName}`
                        : googleMapsData.photos.length > 0
                          ? 'Populated from live Google Maps photo'
                          : 'Slot awaiting Google Maps photo'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 sm:col-span-3 sm:justify-end">
                    <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[#29221F] px-3 py-1.5 text-[11px] font-medium tracking-[0.1em] text-[#29221F] uppercase transition-colors hover:bg-[#29221F] hover:text-[#F7F3EC]">
                      <Upload className="h-3 w-3" aria-hidden="true" />
                      <span>{entry ? 'Replace' : 'Override'}</span>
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
