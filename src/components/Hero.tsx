import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { BOUTIQUE_IMAGES } from '../assets/boutique';
import { BUSINESS_CONFIG } from '../config/business';
import { MediaPlate } from './MediaPlate';

export function Hero() {
  return (
    <section
      id="top"
      className="relative border-b border-[#D8C9B8] bg-[#F7F3EC]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-16">
        {/* Left editorial copy column */}
        <div className="animate-soft-rise flex flex-col justify-between lg:col-span-7 lg:pr-6">
          <div className="flex flex-col justify-center lg:my-auto">
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#62554D] uppercase">
              {BUSINESS_CONFIG.neighbourhood} · {BUSINESS_CONFIG.city}
            </p>

            <h1 className="font-editorial text-balance mt-6 text-[clamp(2.75rem,5.2vw,4.75rem)] font-normal leading-[1.04] tracking-[-0.015em] text-[#29221F]">
              Where Tradition Meets{' '}
              <em className="italic font-normal text-[#433833]">Contemporary</em>{' '}
              Style
            </h1>

            <p className="mt-7 max-w-[50ch] text-[15px] leading-[1.7] text-[#433833] sm:text-base">
              {BUSINESS_CONFIG.tagline}. Visit our two-level boutique in
              Talwandi, Kota for handloom sarees, zari weaves, ikat drapes, and
              block-printed textiles.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#collections"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#29221F] px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#F7F3EC] uppercase whitespace-nowrap transition-colors hover:bg-[#433833] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#29221F]"
              >
                <span>Explore Collection</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#29221F]/35 bg-transparent px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#29221F] uppercase whitespace-nowrap transition-colors hover:border-[#29221F] hover:bg-[#EFE9DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#29221F]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Contact Us</span>
              </a>
            </div>
          </div>

          {/* Quiet editorial store metadata line */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8C9B8] pt-5 text-xs text-[#62554D] lg:mt-16">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Sector - C, Talwandi</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Open Daily, 9:00 AM – 7:00 PM</span>
            </div>

            <a
              href={BUSINESS_CONFIG.links.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#29221F] underline decoration-[#C5A77D] underline-offset-4 transition-colors hover:text-[#9E7F55]"
            >
              Get directions
            </a>
          </div>
        </div>

        {/* Right full-height real Desi Dhaage showroom photograph */}
        <div className="lg:col-span-5">
          <MediaPlate
            src={BOUTIQUE_IMAGES.heroBoutique}
            alt="Desi Dhaage two-level handloom saree boutique interior in Talwandi, Kota"
            eager
            className="aspect-[4/5] w-full lg:h-full lg:min-h-[560px]"
          />
        </div>
      </div>
    </section>
  );
}
