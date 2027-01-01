import type { GalleryPlate } from '../types';

/**
 * Editorial Boutique Gallery Plates
 * Strictly reserved for verified photographs from Desi Dhaage's official
 * Google Maps business listing. Place files inside /public/images/google-maps/.
 */
export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'gal-01',
    plateNumber: 'Plate 01',
    title: 'Store Exterior & Signage',
    caption: 'Street-facing view of Desi Dhaage in Sector - C, Talwandi, Kota.',
    subject: 'Exterior',
    aspect: 'landscape',
    slotId: 'gallery-exterior',
    imagePath: '/images/google-maps/gallery-exterior.jpg',
    imageAlt: 'Desi Dhaage store exterior and signage in Talwandi, Kota (Google Maps photo slot)',
  },
  {
    id: 'gal-02',
    plateNumber: 'Plate 02',
    title: 'Clothing Racks & Silhouettes',
    caption: 'Curated seasonal hanging racks inside the boutique.',
    subject: 'Displays',
    aspect: 'portrait',
    slotId: 'gallery-racks',
    imagePath: '/images/google-maps/gallery-racks.jpg',
    imageAlt: 'Desi Dhaage clothing racks inside the Kota boutique (Google Maps photo slot)',
  },
  {
    id: 'gal-03',
    plateNumber: 'Plate 03',
    title: 'Showroom Interior View',
    caption: 'Wide interior composition showcasing the boutique layout and lighting.',
    subject: 'Interior',
    aspect: 'landscape',
    slotId: 'gallery-interior-wide',
    imagePath: '/images/google-maps/gallery-interior-wide.jpg',
    imageAlt: 'Desi Dhaage boutique interior wide view (Google Maps photo slot)',
  },
  {
    id: 'gal-04',
    plateNumber: 'Plate 04',
    title: 'Display & Textile Detail',
    caption: 'Close-up photograph of garments, fabrics, or featured displays.',
    subject: 'Collection',
    aspect: 'portrait',
    slotId: 'gallery-display-detail',
    imagePath: '/images/google-maps/gallery-display-detail.jpg',
    imageAlt: 'Desi Dhaage display and textile detail (Google Maps photo slot)',
  },
  {
    id: 'gal-05',
    plateNumber: 'Plate 05',
    title: 'Boutique Styling Corner',
    caption: 'Mirror, seating, or browsing corner from the Google Maps listing.',
    subject: 'Interior',
    aspect: 'landscape',
    slotId: 'gallery-corner',
    imagePath: '/images/google-maps/gallery-corner.jpg',
    imageAlt: 'Desi Dhaage styling corner inside the store (Google Maps photo slot)',
  },
  {
    id: 'gal-06',
    plateNumber: 'Plate 06',
    title: 'Featured Collection Display',
    caption: 'Additional verified collection photograph from the official listing.',
    subject: 'Collection',
    aspect: 'portrait',
    slotId: 'gallery-seasonal',
    imagePath: '/images/google-maps/gallery-seasonal.jpg',
    imageAlt: 'Desi Dhaage featured collection display (Google Maps photo slot)',
  },
];
