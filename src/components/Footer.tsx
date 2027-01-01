import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildGeneralEnquiryUrl } from '../utils/whatsapp';

interface FooterProps {
  onOpenChecklist: () => void;
  previewCount: number;
  googlePhotoCount: number;
  googleMapsUrl?: string;
}

export function Footer({
  onOpenChecklist,
  previewCount,
  googlePhotoCount,
  googleMapsUrl,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#29221F] text-[#F7F3EC]">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F7F3EC]/15 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-editorial text-3xl font-medium tracking-[0.06em] text-[#F7F3EC]"
            >
              {BUSINESS_CONFIG.brandName}
            </a>
            <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-[#D8C9B8]/85">
              {BUSINESS_CONFIG.tagline}. Contemporary Indian womenswear boutique
              located in {BUSINESS_CONFIG.neighbourhood}, {BUSINESS_CONFIG.city}.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-[11px] font-medium tracking-[0.18em] text-[#C5A77D] uppercase">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8C9B8]">
              {[
                { label: 'About', href: '#about' },
                { label: 'Collections', href: '#collections' },
                { label: 'Catalogue', href: '#catalogue' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#F7F3EC]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-[11px] font-medium tracking-[0.18em] text-[#C5A77D] uppercase">
              Boutique Details
            </h3>
            <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-[#D8C9B8]/90">
              <p>
                {BUSINESS_CONFIG.contact.addressLine1},{' '}
                {BUSINESS_CONFIG.contact.addressLine2}
                <br />
                {BUSINESS_CONFIG.contact.cityStatePin}
              </p>
              <p className="tabular-nums">
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="hover:text-[#F7F3EC]"
                >
                  {BUSINESS_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p className="tabular-nums text-xs text-[#D8C9B8]/75">
                Monday – Sunday · 9:00 AM – 7:00 PM IST
              </p>
            </address>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-xs font-medium tracking-[0.1em] uppercase">
              <a
                href={googleMapsUrl || BUSINESS_CONFIG.links.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F7F3EC] transition-colors hover:text-[#C5A77D]"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Directions</span>
              </a>
              <a
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F7F3EC] transition-colors hover:text-[#C5A77D]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              {BUSINESS_CONFIG.links.instagramUrl && (
                <a
                  href={BUSINESS_CONFIG.links.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F7F3EC] transition-colors hover:text-[#C5A77D]"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#D8C9B8]/75 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {BUSINESS_CONFIG.brandName}. {BUSINESS_CONFIG.city}.
          </p>

          {BUSINESS_CONFIG.enableOwnerPhotoPreview && (
            <button
              type="button"
              onClick={onOpenChecklist}
              className="underline decoration-[#C5A77D]/60 underline-offset-4 transition-colors hover:text-[#F7F3EC]"
            >
              Google Maps photo checklist
              {googlePhotoCount > 0
                ? ` (${googlePhotoCount} live)`
                : previewCount > 0
                  ? ` (${previewCount} previewed)`
                  : ''}
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
