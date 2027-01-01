import type { ProductItem } from '../types';

/**
 * Featured Showcase Pieces — Desi Dhaage
 *
 * Uses the authentic local boutique photographs stored in /public/images/google-maps/.
 * Names and descriptions reflect the visible pieces; update pricing directly here
 * whenever fixed prices are confirmed by the boutique owner.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'dd-01',
    code: 'DD-01',
    name: 'Emerald & Magenta Ikat Zari Saree',
    categorySlug: 'handloom-sarees',
    categoryLabel: 'Handloom Sarees',
    description:
      'Green ikat body paired with a rich magenta brocade weave and woven paisley-floral zari border.',
    sizes: ['Standard Saree (6.3m incl. blouse)'],
    colours: ['Emerald Green / Magenta'],
    priceLabel: 'Price on enquiry',
    isDemo: false,
    slotId: 'product-01',
    imagePath: '/images/google-maps/product-01.jpg',
    imageAlt: 'Emerald green and magenta ikat zari saree photographed at Desi Dhaage',
  },
  {
    id: 'dd-02',
    code: 'DD-02',
    name: 'Crimson Temple Zari Handloom Saree',
    categorySlug: 'zari-weaves',
    categoryLabel: 'Zari Border Classics',
    description:
      'Classic red handloom saree finished with layered metallic temple zari bands along the border.',
    sizes: ['Standard Saree (6.3m incl. blouse)'],
    colours: ['Crimson Red / Zari'],
    priceLabel: 'Price on enquiry',
    isDemo: false,
    slotId: 'product-02',
    imagePath: '/images/google-maps/product-02.jpg',
    imageAlt: 'Crimson red temple zari border handloom saree photographed at Desi Dhaage',
  },
  {
    id: 'dd-03',
    code: 'DD-03',
    name: 'Rani Pink Handwoven Motif Saree',
    categorySlug: 'artisan-motifs',
    categoryLabel: 'Handwoven Motif Drapes',
    description:
      'Vibrant magenta drape woven with delicate geometric diamond checks and traditional border motifs.',
    sizes: ['Standard Saree (6.3m incl. blouse)'],
    colours: ['Rani Pink / Silver-White'],
    priceLabel: 'Price on enquiry',
    isDemo: false,
    slotId: 'product-03',
    imagePath: '/images/google-maps/product-03.jpg',
    imageAlt: 'Rani pink handwoven motif saree draped on wooden rack at Desi Dhaage',
  },
  {
    id: 'dd-04',
    code: 'DD-04',
    name: 'Indigo & Crimson Block-Print Bundle',
    categorySlug: 'block-prints',
    categoryLabel: 'Block-Print Textiles',
    description:
      'Hand-printed cotton fabrics combining botanical motifs, chevron bands, and contrast stitched borders.',
    sizes: ['Unstitched Yardage', 'Suit Set Cut'],
    colours: ['Indigo / Rust', 'Indigo / Crimson', 'Indigo / Charcoal'],
    priceLabel: 'Price on enquiry',
    isDemo: false,
    slotId: 'product-04',
    imagePath: '/images/google-maps/product-04.jpg',
    imageAlt: 'Indigo, rust and crimson block-printed fabric bundles at Desi Dhaage',
  },
  {
    id: 'dd-05',
    code: 'DD-05',
    name: 'Terracotta & Indigo Showroom Drapes',
    categorySlug: 'artisan-fabrics',
    categoryLabel: 'Artisan Yardage & Fabrics',
    description:
      'Deep terracotta floral print and indigo dot-dyed artisan drapes featured on our showroom tables.',
    sizes: ['Unstitched Yardage', 'Saree Length'],
    colours: ['Indigo / Sage Dot', 'Terracotta / Charcoal'],
    priceLabel: 'Price on enquiry',
    isDemo: false,
    slotId: 'product-05',
    imagePath: '/images/google-maps/product-05.jpg',
    imageAlt: 'Terracotta and indigo artisan fabrics on showroom display table at Desi Dhaage',
  },
  {
    id: 'dd-06',
    code: 'DD-06',
    name: 'Olive & Grey Ikat Everyday Saree Edit',
    categorySlug: 'ikat-cottons',
    categoryLabel: 'Ikat & Everyday Drapes',
    description:
      'Soft everyday handloom sarees in sage olive, slate grey chevron ikat, and earthy rust.',
    sizes: ['Standard Saree (6.3m incl. blouse)'],
    colours: ['Olive / Grey', 'Rust / Ivory', 'Black / Rust Ikat'],
    priceLabel: 'Price on enquiry',
    isDemo: false,
    slotId: 'product-06',
    imagePath: '/images/google-maps/product-06.jpg',
    imageAlt: 'Olive, grey and rust ikat sarees displayed on wooden table inside Desi Dhaage',
  },
];
