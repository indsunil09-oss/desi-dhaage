import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import type { GooglePlacePhotoItem } from '../hooks/useGoogleMapsPhotos';
import type { ProductItem } from '../types';
import { buildProductEnquiryUrl } from '../utils/whatsapp';
import { MediaPlate } from './MediaPlate';

interface ProductModalProps {
  product: ProductItem | null;
  previewUrl?: string;
  googlePhoto?: GooglePlacePhotoItem;
  onClose: () => void;
  onUploadFile?: (slotId: string, file: File) => void;
  onClearPreview?: (slotId: string) => void;
}

export function ProductModal({
  product,
  previewUrl,
  googlePhoto,
  onClose,
  onUploadFile,
  onClearPreview,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColour, setSelectedColour] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '');
      setSelectedColour(product.colours[0] || '');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const enquiryUrl = buildProductEnquiryUrl({
    name: product.name,
    code: product.code,
    size: selectedSize,
    colour: selectedColour,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29221F]/70 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#F7F3EC] md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close piece details"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center border border-[#D8C9B8] bg-[#F7F3EC] text-[#29221F] transition-colors hover:bg-[#EFE9DF]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="md:col-span-6">
          <MediaPlate
            slotId={product.slotId}
            src={product.imagePath}
            previewUrl={previewUrl}
            googlePhotoUrl={googlePhoto?.uri}
            attributions={googlePhoto?.attributions}
            alt={product.imageAlt}
            plateLabel={product.isDemo ? 'Sample Entry' : product.code}
            aspectLabel="3:4"
            title={product.name}
            filename={`${product.slotId}.jpg`}
            onUploadFile={onUploadFile}
            onClearPreview={onClearPreview}
            className="aspect-[3/4] h-full w-full"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-9 md:col-span-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#9E7F55] uppercase">
              {product.categoryLabel} · {product.code}
            </p>
            <h3
              id="product-modal-title"
              className="font-editorial mt-2 pr-8 text-3xl font-medium leading-tight text-[#29221F]"
            >
              {product.name}
            </h3>

            <p className="mt-3 text-sm font-medium text-[#29221F]">
              {product.priceLabel}
            </p>

            {product.isDemo && (
              <p className="mt-3 border-t border-b border-[#D8C9B8] py-2.5 text-xs leading-relaxed text-[#62554D]">
                Demonstration entry. Replace with verified garment details, live
                stock, and pricing supplied by Desi Dhaage.
              </p>
            )}

            <p className="mt-5 text-sm leading-[1.75] text-[#433833]">
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mt-7">
              <p className="text-[11px] font-medium tracking-[0.14em] text-[#62554D] uppercase">
                Preferred Size
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[40px] min-w-[46px] border px-3 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#29221F] bg-[#29221F] text-[#F7F3EC]'
                          : 'border-[#D8C9B8] bg-[#FFFFFF] text-[#29221F] hover:border-[#29221F]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Colour Selection */}
            <div className="mt-6">
              <p className="text-[11px] font-medium tracking-[0.14em] text-[#62554D] uppercase">
                Preferred Colour
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.colours.map((colour) => {
                  const active = selectedColour === colour;
                  return (
                    <button
                      key={colour}
                      type="button"
                      onClick={() => setSelectedColour(colour)}
                      className={`min-h-[40px] border px-3.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#29221F] bg-[#29221F] text-[#F7F3EC]'
                          : 'border-[#D8C9B8] bg-[#FFFFFF] text-[#29221F] hover:border-[#29221F]'
                      }`}
                    >
                      {colour}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#D8C9B8] pt-6">
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#29221F] px-6 py-3 text-[12px] font-medium tracking-[0.14em] text-[#F7F3EC] uppercase transition-colors hover:bg-[#433833]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
            <p className="mt-2.5 text-center text-[11px] text-[#62554D]">
              Opens WhatsApp with your selected size & colour pre-filled.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
