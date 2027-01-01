import type { CollectionItem } from '../types';

/**
 * Editable Collections Data
 *
 * Categories reflect offerings noted on Desi Dhaage's public storefront (desidhaage.co).
 * Adjust titles, descriptions, or add/remove rows as confirmed by the boutique owner.
 * Place official Google Maps photographs inside /public/images/google-maps/.
 */
export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'kurtis',
    slug: 'kurtis',
    title: 'Kurtis & Kota Doria',
    shortLabel: 'Kurtis',
    description:
      'Airy everyday kurtis and regional Kota Doria silhouettes suited for effortless daywear and gatherings.',
    slotId: 'collection-kurtis',
    imagePath: '/images/google-maps/collection-kurtis.jpg',
    imageAlt: 'Desi Dhaage kurtis and Kota Doria collection from Google Maps gallery',
    isEditableProposal: true,
  },
  {
    id: 'coords',
    slug: 'coords',
    title: 'Co-ord Sets',
    shortLabel: 'Co-ord Sets',
    description:
      'Matched two-piece silhouettes pairing relaxed tailoring with contemporary Indian prints and textures.',
    slotId: 'collection-coords',
    imagePath: '/images/google-maps/collection-coords.jpg',
    imageAlt: 'Desi Dhaage co-ord sets collection from Google Maps gallery',
    isEditableProposal: true,
  },
  {
    id: 'dresses',
    slug: 'dresses',
    title: 'Contemporary Dresses',
    shortLabel: 'Dresses',
    description:
      'Easy, flattering dresses designed for daytime outings, travel, and understated evening dressing.',
    slotId: 'collection-dresses',
    imagePath: '/images/google-maps/collection-dresses.jpg',
    imageAlt: 'Desi Dhaage contemporary dresses collection from Google Maps gallery',
    isEditableProposal: true,
  },
  {
    id: 'ethnic',
    slug: 'ethnic',
    title: 'Ethnic & Farshi Sets',
    shortLabel: 'Ethnic Sets',
    description:
      'Classic Indian ensembles and farshi silhouettes styled with subtle detail for celebrations and family occasions.',
    slotId: 'collection-ethnic',
    imagePath: '/images/google-maps/collection-ethnic.jpg',
    imageAlt: 'Desi Dhaage ethnic and farshi sets from Google Maps gallery',
    isEditableProposal: true,
  },
  {
    id: 'shirts',
    slug: 'shirts',
    title: 'Shirts & Daily Wear',
    shortLabel: 'Shirts',
    description:
      'Clean-cut shirts and casual separates created for comfortable everyday rotation and layering.',
    slotId: 'collection-shirts',
    imagePath: '/images/google-maps/collection-shirts.jpg',
    imageAlt: 'Desi Dhaage shirts and casual wear from Google Maps gallery',
    isEditableProposal: true,
  },
  {
    id: 'new-arrivals',
    slug: 'new-arrivals',
    title: 'New Arrivals',
    shortLabel: 'New Arrivals',
    description:
      'Latest boutique drops currently on display at the Talwandi store. Confirm sizes directly on WhatsApp.',
    slotId: 'collection-new-arrivals',
    imagePath: '/images/google-maps/collection-new-arrivals.jpg',
    imageAlt: 'Desi Dhaage new arrivals display from Google Maps gallery',
    isEditableProposal: true,
  },
];
