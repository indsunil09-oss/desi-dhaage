import type { ProductItem } from '../types';

/**
 * Editable Showcase Catalogue — DEMONSTRATION ENTRIES
 *
 * No actual prices, stock counts, or unverified SKU names are invented here.
 * Replace each entry with verified pieces, exact pricing, sizes, and Google Maps
 * photographs when the boutique owner shares the live catalogue.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'demo-01',
    code: 'DD-DEMO-01',
    name: 'Kota Doria Kurti Set',
    categorySlug: 'kurtis',
    categoryLabel: 'Kurtis & Kota Doria',
    description:
      'Sample catalogue entry for a lightweight kurti silhouette. Replace with the verified garment description, fabric notes, and boutique photograph.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colours: ['Ivory', 'Soft Sage', 'Muted Beige'],
    priceLabel: 'Price on enquiry',
    isDemo: true,
    slotId: 'product-01',
    imagePath: '/images/google-maps/product-01.jpg',
    imageAlt: 'Demonstration slot for Kota Doria Kurti Set — upload official Google Maps photo',
  },
  {
    id: 'demo-02',
    code: 'DD-DEMO-02',
    name: 'Two-Piece Printed Co-ord Set',
    categorySlug: 'coords',
    categoryLabel: 'Co-ord Sets',
    description:
      'Sample catalogue entry for a coordinated top and trouser set. Update with confirmed prints, cut details, and live availability.',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['Warm Sand', 'Indigo Note', 'Charcoal'],
    priceLabel: 'Price on enquiry',
    isDemo: true,
    slotId: 'product-02',
    imagePath: '/images/google-maps/product-02.jpg',
    imageAlt: 'Demonstration slot for Co-ord Set — upload official Google Maps photo',
  },
  {
    id: 'demo-03',
    code: 'DD-DEMO-03',
    name: 'Relaxed Midi Day Dress',
    categorySlug: 'dresses',
    categoryLabel: 'Contemporary Dresses',
    description:
      'Sample catalogue entry for a contemporary dress silhouette. Replace with real dress photograph and measurements from Desi Dhaage.',
    sizes: ['XS', 'S', 'M', 'L'],
    colours: ['Champagne', 'Deep Espresso', 'Dusty Rose'],
    priceLabel: 'Price on enquiry',
    isDemo: true,
    slotId: 'product-03',
    imagePath: '/images/google-maps/product-03.jpg',
    imageAlt: 'Demonstration slot for Relaxed Midi Day Dress — upload official Google Maps photo',
  },
  {
    id: 'demo-04',
    code: 'DD-DEMO-04',
    name: 'Festive Farshi Set',
    categorySlug: 'ethnic',
    categoryLabel: 'Ethnic & Farshi Sets',
    description:
      'Sample catalogue entry for an ethnic or farshi ensemble. Confirm dupatta pairing, embroidery notes, and pricing directly with the boutique.',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['Alabaster', 'Muted Gold', 'Deep Plum'],
    priceLabel: 'Price on enquiry',
    isDemo: true,
    slotId: 'product-04',
    imagePath: '/images/google-maps/product-04.jpg',
    imageAlt: 'Demonstration slot for Festive Farshi Set — upload official Google Maps photo',
  },
  {
    id: 'demo-05',
    code: 'DD-DEMO-05',
    name: 'Tailored Everyday Shirt',
    categorySlug: 'shirts',
    categoryLabel: 'Shirts & Daily Wear',
    description:
      'Sample catalogue entry for a casual button-down shirt. Replace with exact textile details and confirmed colourways before launch.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colours: ['Off-White', 'Taupe', 'Ink Blue'],
    priceLabel: 'Price on enquiry',
    isDemo: true,
    slotId: 'product-05',
    imagePath: '/images/google-maps/product-05.jpg',
    imageAlt: 'Demonstration slot for Tailored Everyday Shirt — upload official Google Maps photo',
  },
  {
    id: 'demo-06',
    code: 'DD-DEMO-06',
    name: 'New Arrival Boutique Edit',
    categorySlug: 'new-arrivals',
    categoryLabel: 'New Arrivals',
    description:
      'Sample catalogue entry highlighting the latest in-store drop at Talwandi, Kota. Enquire on WhatsApp for current pieces on the rack.',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['As Available In Store'],
    priceLabel: 'Price on enquiry',
    isDemo: true,
    slotId: 'product-06',
    imagePath: '/images/google-maps/product-06.jpg',
    imageAlt: 'Demonstration slot for New Arrival Boutique Edit — upload official Google Maps photo',
  },
];
