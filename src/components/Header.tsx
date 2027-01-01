import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildGeneralEnquiryUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Catalogue', href: '#catalogue' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#D8C9B8] bg-[#F7F3EC]/95 backdrop-blur-sm'
          : 'border-b border-[#D8C9B8]/60 bg-[#F7F3EC]'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Single text brand wordmark */}
        <a
          href="#top"
          className="font-editorial text-2xl font-medium tracking-[0.06em] text-[#29221F] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 sm:text-[1.7rem]"
        >
          {BUSINESS_CONFIG.brandName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[13px] font-medium tracking-[0.08em] text-[#433833] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#29221F] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#C5A77D] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildGeneralEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[40px] items-center justify-center bg-[#29221F] px-5 py-2.5 text-[12px] font-medium tracking-[0.12em] text-[#F7F3EC] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#433833] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#29221F] md:inline-flex"
          >
            Enquire
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#D8C9B8] text-[#29221F] transition-colors hover:bg-[#EFE9DF] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D8C9B8] bg-[#F7F3EC] px-5 pb-8 pt-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#D8C9B8]/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between py-3 text-sm font-medium tracking-[0.1em] text-[#29221F] uppercase"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-[#9E7F55]">
                  →
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[46px] w-full items-center justify-center bg-[#29221F] px-6 py-3 text-[12px] font-medium tracking-[0.14em] text-[#F7F3EC] uppercase transition-colors hover:bg-[#433833]"
            >
              Enquire on WhatsApp
            </a>
            <p className="text-center text-xs text-[#62554D]">
              {BUSINESS_CONFIG.neighbourhood}, {BUSINESS_CONFIG.city} · Open Daily 9 AM – 7 PM
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
