import { useEffect, useState } from 'react';

interface MediaPlateProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  dark?: boolean;
  objectPosition?: 'center' | 'top';
  onClick?: () => void;
}

export function MediaPlate({
  src,
  alt,
  className = '',
  eager = false,
  dark = false,
  objectPosition = 'center',
  onClick,
}: MediaPlateProps) {
  const [retries, setRetries] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setRetries(0);
    setFailed(false);
  }, [src]);

  const activeSrc =
    retries === 0
      ? src
      : `${src}${src.includes('?') ? '&' : '?'}retry=${retries}`;

  const handleError = () => {
    // Retry once on transient network hiccups before showing fallback text
    if (retries < 1 && !src.startsWith('data:')) {
      window.setTimeout(() => setRetries((n) => n + 1), 250);
      return;
    }
    setFailed(true);
  };

  return (
    <div
      className={`group relative overflow-hidden ${
        dark
          ? 'bg-[#211B18] border border-[#C5A77D]/25'
          : 'bg-[#EFE9DF] border border-[#D8C9B8]'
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
      aria-label={onClick ? `Inspect ${alt}` : undefined}
    >
      {!failed ? (
        <img
          src={activeSrc}
          alt={alt}
          loading="eager"
          decoding={eager ? 'sync' : 'async'}
          fetchPriority={eager ? 'high' : 'auto'}
          onError={handleError}
          className={`absolute inset-0 h-full w-full object-cover opacity-100 ${
            objectPosition === 'top' ? 'object-top' : 'object-center'
          } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
        />
      ) : (
        <div
          className={`flex h-full w-full items-center justify-center p-6 text-center text-xs ${
            dark ? 'text-[#D8C9B8]' : 'text-[#62554D]'
          }`}
        >
          <span>{alt}</span>
        </div>
      )}
    </div>
  );
}
