import { MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import type { GooglePlacePhotoItem } from '../hooks/useGoogleMapsPhotos';
import { MediaPlate } from './MediaPlate';

interface AboutSectionProps {
  previewUrl?: string;
  googlePhoto?: GooglePlacePhotoItem;
  isLoadingGoogle?: boolean;
  googleMapsUrl?: string;
  onUploadFile?: (slotId: string, file: File) => void;
  onClearPreview?: (slotId: string) => void;
}

export function AboutSection({
  previewUrl,
  googlePhoto,
  isLoadingGoogle,
  googleMapsUrl,
  onUploadFile,
  onClearPreview,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#D8C9B8] bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Boutique Interior Photograph Plate */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <MediaPlate
            slotId="boutique-interior"
            src="/images/google-maps/boutique-interior.jpg"
            previewUrl={previewUrl}
            googlePhotoUrl={googlePhoto?.uri}
            attributions={googlePhoto?.attributions}
            isLoadingGoogle={isLoadingGoogle}
            alt="Desi Dhaage boutique interior in Talwandi, Kota, Rajasthan"
            plateLabel="Atelier Plate"
            aspectLabel="4:5"
            title="Boutique Interior View"
            filename="boutique-interior.jpg"
            onUploadFile={onUploadFile}
            onClearPreview={onClearPreview}
            className="aspect-[4/5] w-full"
          />
        </div>

        {/* Brand Introduction */}
        <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-4">
          <p className="text-[12px] font-medium tracking-[0.2em] text-[#9E7F55] uppercase">
            About Desi Dhaage
          </p>

          <h2 className="font-editorial text-balance mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.12] text-[#29221F]">
            {BUSINESS_CONFIG.about.lead}
          </h2>

          <div className="mt-7 h-[1px] w-14 bg-[#C5A77D]" aria-hidden="true" />

          <div className="mt-7 max-w-[60ch] space-y-5 text-[15px] leading-[1.8] text-[#433833] sm:text-base">
            {BUSINESS_CONFIG.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-1 gap-6 border-t border-[#D8C9B8] pt-7 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-medium tracking-[0.16em] text-[#62554D] uppercase">
                Founder
              </dt>
              <dd className="font-editorial mt-1.5 text-xl text-[#29221F]">
                {BUSINESS_CONFIG.founder}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium tracking-[0.16em] text-[#62554D] uppercase">
                Store Location
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#29221F]">
                {BUSINESS_CONFIG.contact.addressLine2}, {BUSINESS_CONFIG.city}
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <a
              href={googleMapsUrl || BUSINESS_CONFIG.links.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 text-[12px] font-medium tracking-[0.14em] text-[#29221F] uppercase underline decoration-[#C5A77D] underline-offset-[6px] transition-colors hover:text-[#9E7F55]"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Find us on Google Maps</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
