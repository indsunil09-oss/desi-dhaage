import { useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import type { GooglePhotoAttribution } from '../hooks/useGoogleMapsPhotos';

interface MediaPlateProps {
  slotId: string;
  src: string;
  previewUrl?: string;
  googlePhotoUrl?: string;
  attributions?: GooglePhotoAttribution[];
  isLoadingGoogle?: boolean;
  alt: string;
  plateLabel: string;
  title: string;
  filename: string;
  aspectLabel?: string;
  className?: string;
  eager?: boolean;
  dark?: boolean;
  onUploadFile?: (slotId: string, file: File) => void;
  onClearPreview?: (slotId: string) => void;
  onClick?: () => void;
}

/**
 * Abstract woven-thread geometric mark symbolizing "Dhaage" (threads).
 * Pure architectural ornament — never pretends to be a product or store photograph.
 */
function ThreadMark({ dark }: { dark?: boolean }) {
  const stroke = dark ? '#C5A77D' : '#9E7F55';
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className="opacity-70"
    >
      <path d="M8 34C14 18 24 12 36 10" stroke={stroke} strokeWidth="1" />
      <path d="M10 10C18 14 26 24 34 36" stroke={stroke} strokeWidth="1" />
      <path d="M6 22H38" stroke={stroke} strokeWidth="0.75" strokeDasharray="2 3" />
      <circle cx="22" cy="22" r="2.2" fill={stroke} />
    </svg>
  );
}

export function MediaPlate({
  slotId,
  src,
  previewUrl,
  googlePhotoUrl,
  attributions,
  isLoadingGoogle = false,
  alt,
  plateLabel,
  title,
  filename,
  aspectLabel,
  className = '',
  eager = false,
  dark = false,
  onUploadFile,
  onClearPreview,
  onClick,
}: MediaPlateProps) {
  // Priority: 1. Local owner preview  2. Live Google Maps API photo  3. Static file path
  const activeSrc = previewUrl || googlePhotoUrl || src;
  const usingGooglePhoto = !previewUrl && Boolean(googlePhotoUrl);

  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [activeSrc]);

  const showImage = Boolean(activeSrc) && !failed;
  const showEmptyPlate = !showImage || !loaded;
  const primaryAttribution =
    usingGooglePhoto && attributions && attributions.length > 0
      ? attributions[0]
      : null;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && onUploadFile) {
      onUploadFile(slotId, file);
    }
    event.target.value = '';
  };

  return (
    <div
      className={`group relative overflow-hidden ${
        dark
          ? 'plate-canvas-dark border border-[#C5A77D]/25 text-[#F7F3EC]'
          : 'plate-canvas border border-[#D8C9B8] text-[#29221F]'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      aria-label={onClick ? `Inspect ${title}` : undefined}
    >
      {/* Subtle architectural corner hairlines */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t ${
          dark ? 'border-[#C5A77D]/45' : 'border-[#9E7F55]/50'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t ${
          dark ? 'border-[#C5A77D]/45' : 'border-[#9E7F55]/50'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l ${
          dark ? 'border-[#C5A77D]/45' : 'border-[#9E7F55]/50'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r ${
          dark ? 'border-[#C5A77D]/45' : 'border-[#9E7F55]/50'
        }`}
      />

      {/* Verified Google Maps / previewed photograph */}
      {showImage && (
        <img
          src={activeSrc}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Required Google Maps Photo Author Attribution */}
      {loaded && primaryAttribution && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-2 right-2 z-10 max-w-[calc(100%-1rem)] truncate bg-[#29221F]/70 px-2 py-1 text-[10px] leading-none text-[#F7F3EC] backdrop-blur-[2px]"
        >
          <span>Photo: </span>
          {primaryAttribution.uri ? (
            <a
              href={primaryAttribution.uri}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#C5A77D] underline-offset-2 hover:text-[#C5A77D]"
            >
              {primaryAttribution.displayName}
            </a>
          ) : (
            <span>{primaryAttribution.displayName}</span>
          )}
        </div>
      )}

      {/* Honest, refined empty editorial plate */}
      {showEmptyPlate && (
        <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-start justify-between gap-2 text-[11px] tracking-[0.14em] uppercase">
            <span className={dark ? 'text-[#C5A77D]' : 'text-[#62554D]'}>
              {plateLabel}
            </span>
            {aspectLabel && (
              <span className={dark ? 'text-[#D8C9B8]/70' : 'text-[#62554D]/80'}>
                {aspectLabel}
              </span>
            )}
          </div>

          <div className="my-auto flex flex-col items-center py-6 text-center">
            <ThreadMark dark={dark} />
            <p
              className={`font-editorial mt-4 max-w-[24ch] text-lg font-medium leading-snug sm:text-xl ${
                dark ? 'text-[#F7F3EC]' : 'text-[#29221F]'
              }`}
            >
              {title}
            </p>
            <p
              className={`mt-2 max-w-[28ch] text-xs leading-relaxed ${
                dark ? 'text-[#D8C9B8]/80' : 'text-[#62554D]'
              }`}
            >
              {isLoadingGoogle
                ? 'Loading photo from Google Maps…'
                : 'Awaiting official Google Maps photograph'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D8C9B8]/70 pt-3">
            <span
              className={`truncate text-[11px] tracking-[0.02em] ${
                dark ? 'text-[#D8C9B8]/75' : 'text-[#62554D]'
              }`}
              title={`/images/google-maps/${filename}`}
            >
              {filename}
            </span>

            {onUploadFile && (
              <label
                onClick={(e) => e.stopPropagation()}
                className={`inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] uppercase underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                  dark
                    ? 'text-[#C5A77D] hover:text-[#F7F3EC]'
                    : 'text-[#29221F] hover:text-[#9E7F55]'
                }`}
              >
                <Upload className="h-3 w-3" aria-hidden="true" />
                <span>Preview photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            )}
          </div>
        </div>
      )}

      {/* Subtle clear control when a local session preview is loaded */}
      {loaded && previewUrl && onClearPreview && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClearPreview(slotId);
          }}
          title="Remove local preview photo"
          className="absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center bg-[#29221F]/80 text-[#F7F3EC] transition-colors hover:bg-[#29221F]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
