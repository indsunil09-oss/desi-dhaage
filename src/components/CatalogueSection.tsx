import { Eye, MessageCircle } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import type { ProductItem } from '../types';
import { buildProductEnquiryUrl } from '../utils/whatsapp';
import { MediaPlate } from './MediaPlate';

interface CatalogueSectionProps {
  activeCategory: string;
  onResetCategory: () => void;
  onInspectProduct: (product: ProductItem) => void;
}

export function CatalogueSection({
  activeCategory,
  onResetCategory,
  onInspectProduct,
}: CatalogueSectionProps) {
  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.categorySlug === activeCategory);

  return (
    <section
      id="catalogue"
      className="scroll-mt-20 border-b border-[#D8C9B8] bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col gap-6 border-b border-[#D8C9B8] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#9E7F55] uppercase">
              Featured Catalogue
            </p>
            <h2 className="font-editorial text-balance mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] text-[#29221F]">
              Selected Boutique Pieces
            </h2>
          </div>

          <div className="flex flex-col gap-2 lg:items-end">
            <p className="max-w-[46ch] text-xs leading-relaxed text-[#62554D] lg:text-right">
              Photographed directly from Desi Dhaage. Tap any piece to view
              details or enquire on WhatsApp for live availability and pricing.
            </p>
            {activeCategory !== 'all' && (
              <button
                type="button"
                onClick={onResetCategory}
                className="w-fit text-[12px] font-medium tracking-[0.1em] text-[#29221F] uppercase underline decoration-[#C5A77D] underline-offset-4 hover:text-[#9E7F55]"
              >
                Show all pieces ({PRODUCTS.length})
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const enquiryHref = buildProductEnquiryUrl({
              name: product.name,
              code: product.code,
            });

            return (
              <article
                key={product.id}
                className="flex flex-col border-b border-[#D8C9B8]/80 pb-8"
              >
                <MediaPlate
                  src={product.imagePath}
                  alt={product.imageAlt}
                  onClick={() => onInspectProduct(product)}
                  className="aspect-[4/4.5] w-full"
                />

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-3 text-[11px] tracking-[0.12em] text-[#62554D] uppercase">
                    <span className="truncate">{product.categoryLabel}</span>
                    <span className="tabular-nums shrink-0">{product.code}</span>
                  </div>

                  <h3 className="font-editorial mt-2 text-2xl font-medium text-[#29221F]">
                    {product.name}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#433833]">
                    {product.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#62554D]">
                    <span>{product.colours[0]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#29221F]">
                      {product.priceLabel}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 border border-[#D8C9B8] bg-transparent px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#29221F] uppercase whitespace-nowrap transition-colors hover:border-[#29221F] hover:bg-[#F7F3EC]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Details</span>
                    </button>

                    <a
                      href={enquiryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 bg-[#29221F] px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#F7F3EC] uppercase whitespace-nowrap transition-colors hover:bg-[#433833]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
