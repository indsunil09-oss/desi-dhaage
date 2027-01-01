import { BOUTIQUE_IMAGES } from '../assets/boutique';
import type { CollectionItem } from '../types';

/**
 * Boutique Collections — Desi Dhaage
 * All photographs are statically bundled via Vite ES imports so they always
 * load reliably on GitHub, Netlify, and public deployments.
 */
export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'handloom-sarees',
    slug: 'handloom-sarees',
    title: 'Handloom Sarees',
    shortLabel: 'Handloom',
    description:
      'Ikat and brocade handloom sarees with woven floral zari borders, photographed directly from the boutique collection.',
    slotId: 'collection-sarees',
    imagePath: BOUTIQUE_IMAGES.sareeEmerald,
    imageAlt: 'Emerald green and magenta ikat handloom saree with zari floral border at Desi Dhaage',
    isEditableProposal: false,
  },
  {
    id: 'zari-weaves',
    slug: 'zari-weaves',
    title: 'Zari Border Classics',
    shortLabel: 'Zari Classics',
    description:
      'Rich crimson and festive handloom weaves detailed with traditional geometric temple zari borders.',
    slotId: 'collection-crimson',
    imagePath: BOUTIQUE_IMAGES.sareeCrimson,
    imageAlt: 'Crimson red handloom saree with triangular zari border folded on marble at Desi Dhaage',
    isEditableProposal: false,
  },
  {
    id: 'artisan-motifs',
    slug: 'artisan-motifs',
    title: 'Handwoven Motif Drapes',
    shortLabel: 'Motif Drapes',
    description:
      'Statement magenta and jewel-toned drapes featuring delicate woven figurative and geometric motifs.',
    slotId: 'collection-handwoven',
    imagePath: BOUTIQUE_IMAGES.sareeRanipink,
    imageAlt: 'Magenta handwoven motif saree draped over wooden display shelf at Desi Dhaage',
    isEditableProposal: false,
  },
  {
    id: 'block-prints',
    slug: 'block-prints',
    title: 'Block-Print Textiles',
    shortLabel: 'Block Prints',
    description:
      'Layered indigo, crimson, and terracotta block-printed fabrics accented with kantha-style stitch detailing.',
    slotId: 'collection-blockprint',
    imagePath: BOUTIQUE_IMAGES.fabricBlockprint,
    imageAlt: 'Flatlay of indigo, crimson and rust block-printed fabrics at Desi Dhaage',
    isEditableProposal: false,
  },
  {
    id: 'artisan-fabrics',
    slug: 'artisan-fabrics',
    title: 'Artisan Yardage & Fabrics',
    shortLabel: 'Fabrics',
    description:
      'Curated indigo and earthy red artisan fabrics displayed across the showroom’s consultation tables.',
    slotId: 'collection-fabrics',
    imagePath: BOUTIQUE_IMAGES.fabricShowroom,
    imageAlt: 'Blue and terracotta artisan fabrics spread on showroom table at Desi Dhaage',
    isEditableProposal: false,
  },
  {
    id: 'ikat-cottons',
    slug: 'ikat-cottons',
    title: 'Ikat & Everyday Drapes',
    shortLabel: 'Ikat Drapes',
    description:
      'Lightweight ikat, olive, grey, and rust-toned handloom sarees tailored for effortless daily elegance.',
    slotId: 'collection-ikat',
    imagePath: BOUTIQUE_IMAGES.sareeIkat,
    imageAlt: 'Folded ikat and cotton sarees laid across wooden table inside Desi Dhaage showroom',
    isEditableProposal: false,
  },
];
