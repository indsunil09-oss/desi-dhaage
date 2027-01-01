import boutiqueInterior from './boutique-interior.jpg';
import fabricBlockprint from './fabric-blockprint.jpg';
import fabricShowroom from './fabric-showroom.jpg';
import galleryCommunity from './gallery-community.jpg';
import galleryCorner from './gallery-corner.jpg';
import galleryDisplayDetail from './gallery-display-detail.jpg';
import galleryExterior from './gallery-exterior.jpg';
import galleryInteriorWide from './gallery-interior-wide.jpg';
import galleryNight from './gallery-night.jpg';
import galleryRacks from './gallery-racks.jpg';
import galleryTable from './gallery-table.jpg';
import heroBoutique from './hero-boutique.jpg';
import sareeCrimson from './saree-crimson.jpg';
import sareeEmerald from './saree-emerald.jpg';
import sareeIkat from './saree-ikat.jpg';
import sareeRanipink from './saree-ranipink.jpg';

/**
 * Statically bundled boutique photographs.
 * Using ES imports guarantees Vite validates, bundles, and content-hashes
 * every image directly into the production build for reliable hosting on
 * GitHub, Netlify, and subpath deployments.
 */
export const BOUTIQUE_IMAGES = {
  heroBoutique,
  boutiqueInterior,
  sareeEmerald,
  sareeCrimson,
  sareeRanipink,
  fabricBlockprint,
  fabricShowroom,
  sareeIkat,
  galleryInteriorWide,
  galleryRacks,
  galleryExterior,
  galleryCorner,
  galleryNight,
  galleryCommunity,
  galleryDisplayDetail,
  galleryTable,
} as const;
