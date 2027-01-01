import { BUSINESS_CONFIG } from '../config/business';

export function WhyChooseSection() {
  return (
    <section className="border-b border-[#29221F] bg-[#29221F] py-20 text-[#F7F3EC] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b border-[#F7F3EC]/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#C5A77D] uppercase">
              Why Visit Desi Dhaage
            </p>
            <h2 className="font-editorial text-balance mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] text-[#F7F3EC]">
              Thoughtful, Personal & Rooted in Kota
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm leading-relaxed text-[#D8C9B8]">
            Verified highlights focused on the boutique experience—without
            inflated promises or unverified claims.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_CONFIG.whyChoose.map((point) => (
            <div
              key={point.index}
              className="flex flex-col border-t border-[#C5A77D]/35 pt-6"
            >
              <span className="font-editorial text-3xl font-normal tabular-nums text-[#C5A77D]">
                {point.index}
              </span>
              <h3 className="font-editorial mt-4 text-2xl font-medium leading-snug text-[#F7F3EC]">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-[#D8C9B8]/90">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
