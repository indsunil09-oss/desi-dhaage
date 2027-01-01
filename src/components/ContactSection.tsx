import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import type { GooglePlaceDetailsInfo } from '../hooks/useGoogleMapsPhotos';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { StoreMap } from './StoreMap';

const ENQUIRY_TOPICS = [
  'General boutique enquiry',
  'Size & availability check',
  'New arrivals in store',
  'Store visit & directions',
];

interface ContactSectionProps {
  placeInfo?: GooglePlaceDetailsInfo | null;
}

export function ContactSection({ placeInfo }: ContactSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const directionsUrl =
    placeInfo?.googleMapsURI || BUSINESS_CONFIG.links.googleMapsUrl;

  const composedMessage = [
    `Hello Desi Dhaage,`,
    customerName.trim() ? `My name is ${customerName.trim()}.` : null,
    `I would like to enquire about: ${topic}.`,
    notes.trim() ? `Details: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = buildWhatsAppUrl(composedMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="border-b border-[#D8C9B8] pb-8">
          <p className="text-[12px] font-medium tracking-[0.2em] text-[#9E7F55] uppercase">
            Visit & Contact
          </p>
          <h2 className="font-editorial text-balance mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] text-[#29221F]">
            Find Desi Dhaage in Kota
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Verified Store Details */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <dl className="divide-y divide-[#D8C9B8]/80 border-t border-b border-[#D8C9B8]/80">
              {/* Address */}
              <div className="flex gap-4 py-6">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7F55]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.16em] text-[#62554D] uppercase">
                    Store Address
                  </dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-[#29221F]">
                    {placeInfo?.formattedAddress ? (
                      placeInfo.formattedAddress
                    ) : (
                      <>
                        {BUSINESS_CONFIG.contact.addressLine1}
                        <br />
                        {BUSINESS_CONFIG.contact.addressLine2}
                        <br />
                        {BUSINESS_CONFIG.contact.cityStatePin}
                      </>
                    )}
                  </dd>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 py-6">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7F55]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.16em] text-[#62554D] uppercase">
                    Opening Hours
                  </dt>
                  <dd className="mt-1.5 space-y-1 text-[15px] text-[#29221F]">
                    {BUSINESS_CONFIG.contact.hours.map((row) => (
                      <p key={row.days} className="tabular-nums">
                        {row.days}: {row.time}
                      </p>
                    ))}
                  </dd>
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div className="flex gap-4 py-6">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7F55]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.16em] text-[#62554D] uppercase">
                    Phone & WhatsApp
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={BUSINESS_CONFIG.contact.phoneHref}
                      className="text-[15px] font-medium tabular-nums text-[#29221F] underline decoration-[#D8C9B8] underline-offset-4 hover:decoration-[#29221F]"
                    >
                      {BUSINESS_CONFIG.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 py-6">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7F55]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.16em] text-[#62554D] uppercase">
                    Email
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                      className="break-all text-[15px] text-[#29221F] underline decoration-[#D8C9B8] underline-offset-4 hover:decoration-[#29221F]"
                    >
                      {BUSINESS_CONFIG.contact.email}
                    </a>
                  </dd>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex gap-4 py-6">
                <Instagram
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7F55]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.16em] text-[#62554D] uppercase">
                    Instagram
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#433833]">
                    {BUSINESS_CONFIG.links.instagramUrl ? (
                      <a
                        href={BUSINESS_CONFIG.links.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#29221F] underline decoration-[#C5A77D] underline-offset-4 hover:text-[#9E7F55]"
                      >
                        {BUSINESS_CONFIG.links.instagramHandle || 'Follow Desi Dhaage'}
                      </a>
                    ) : (
                      <span className="text-[#62554D]">
                        Editable link — add verified Instagram handle in{' '}
                        <code className="text-xs text-[#29221F]">
                          src/config/business.ts
                        </code>
                      </span>
                    )}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#29221F] px-6 py-3 text-[12px] font-medium tracking-[0.14em] text-[#F7F3EC] uppercase transition-colors hover:bg-[#433833]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Google Maps Directions</span>
              </a>

              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 border border-[#29221F]/35 px-6 py-3 text-[12px] font-medium tracking-[0.14em] text-[#29221F] uppercase transition-colors hover:border-[#29221F] hover:bg-[#F7F3EC]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Boutique</span>
              </a>
            </div>
          </div>

          {/* WhatsApp Direct Enquiry Composer */}
          <div className="border border-[#D8C9B8] bg-[#F7F3EC] p-6 sm:p-9 lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#9E7F55] uppercase">
              Direct Boutique Enquiry
            </p>
            <h3 className="font-editorial mt-2 text-3xl font-normal text-[#29221F]">
              Send a WhatsApp Message
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#62554D]">
              Compose your question below and continue directly in WhatsApp with
              Desi Dhaage. No account or form server required.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-[11px] font-medium tracking-[0.14em] text-[#433833] uppercase"
                >
                  Your Name (optional)
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-2 min-h-[46px] w-full border border-[#D8C9B8] bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#29221F] placeholder:text-[#62554D]/60 focus:border-[#29221F] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-topic"
                  className="block text-[11px] font-medium tracking-[0.14em] text-[#433833] uppercase"
                >
                  What are you looking for?
                </label>
                <select
                  id="enquiry-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-2 min-h-[46px] w-full border border-[#D8C9B8] bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#29221F] focus:border-[#29221F] focus:outline-none"
                >
                  {ENQUIRY_TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-notes"
                  className="block text-[11px] font-medium tracking-[0.14em] text-[#433833] uppercase"
                >
                  Message / Size / Colour Notes
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention any category, size, colour, or visit time you have in mind..."
                  className="mt-2 w-full resize-y border border-[#D8C9B8] bg-[#FFFFFF] px-4 py-3 text-sm leading-relaxed text-[#29221F] placeholder:text-[#62554D]/60 focus:border-[#29221F] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#29221F] px-6 py-3 text-[12px] font-medium tracking-[0.14em] text-[#F7F3EC] uppercase transition-colors hover:bg-[#433833]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Continue on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#D8C9B8] bg-[#FFFFFF] px-5 py-3 text-[12px] font-medium tracking-[0.12em] text-[#29221F] uppercase whitespace-nowrap transition-colors hover:border-[#29221F]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#9E7F55]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Google Map pinned to verified Places API coordinates */}
        {placeInfo?.location && (
          <StoreMap
            position={placeInfo.location}
            title={placeInfo.displayName || BUSINESS_CONFIG.brandName}
          />
        )}
      </div>
    </section>
  );
}
