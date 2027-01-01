export interface CollectionItem {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  description: string;
  slotId: string;
  imagePath: string;
  imageAlt: string;
  isEditableProposal: boolean;
}

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  categorySlug: string;
  categoryLabel: string;
  description: string;
  sizes: string[];
  colours: string[];
  /** Leave null until verified pricing is supplied by the boutique */
  priceLabel: string;
  isDemo: boolean;
  slotId: string;
  imagePath: string;
  imageAlt: string;
}

export interface GalleryPlate {
  id: string;
  plateNumber: string;
  title: string;
  caption: string;
  subject: 'Exterior' | 'Interior' | 'Displays' | 'Collection';
  aspect: 'landscape' | 'portrait';
  slotId: string;
  imagePath: string;
  imageAlt: string;
}

export interface PhotoSlotSpec {
  id: string;
  plateLabel: string;
  filename: string;
  path: string;
  section: string;
  aspectLabel: string;
  requirement: string;
}

export interface WhyChoosePoint {
  index: string;
  title: string;
  description: string;
}
