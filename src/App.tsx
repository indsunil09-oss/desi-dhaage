import { useEffect, useMemo, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { AboutSection } from './components/AboutSection';
import { CatalogueSection } from './components/CatalogueSection';
import { CollectionsSection } from './components/CollectionsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Lightbox } from './components/Lightbox';
import { PhotoChecklistModal } from './components/PhotoChecklistModal';
import { ProductModal } from './components/ProductModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import { BUSINESS_CONFIG } from './config/business';
import { GALLERY_PLATES } from './data/gallery';
import {
  buildSlotPhotoMap,
  useGoogleMapsPhotos,
  type UseGoogleMapsPhotosResult,
} from './hooks/useGoogleMapsPhotos';
import { useLocalPhotos } from './hooks/useLocalPhotos';
import type { GalleryPlate, ProductItem } from './types';

const EMPTY_MAPS_DATA: UseGoogleMapsPhotosResult = {
  status: 'idle',
  errorMessage: null,
  photos: [],
  placeInfo: null,
  retry: () => {},
};

interface BoutiqueViewProps {
  googleMapsData: UseGoogleMapsPhotosResult;
  quotaExceeded: boolean;
}

function BoutiqueView({ googleMapsData, quotaExceeded }: BoutiqueViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [lightboxPlate, setLightboxPlate] = useState<GalleryPlate | null>(null);
  const [checklistOpen, setChecklistOpen] = useState(false);

  const { previews, setSlotPhoto, clearSlotPhoto, clearAllPhotos, previewCount } =
    useLocalPhotos();

  const googlePhotosBySlot = useMemo(
    () => buildSlotPhotoMap(googleMapsData.photos),
    [googleMapsData.photos],
  );

  const uploadHandler = BUSINESS_CONFIG.enableOwnerPhotoPreview
    ? setSlotPhoto
    : undefined;
  const clearHandler = BUSINESS_CONFIG.enableOwnerPhotoPreview
    ? clearSlotPhoto
    : undefined;

  const handleSelectCategory = (slug: string, shouldScroll = false) => {
    setActiveCategory(slug);
    if (shouldScroll) {
      const target = document.getElementById('catalogue');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#29221F]">
      {quotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header />

      <main>
        <Hero
          previewUrl={previews['hero-boutique']?.url}
          googlePhoto={googlePhotosBySlot['hero-boutique']}
          isLoadingGoogle={googleMapsData.status === 'loading'}
          onUploadFile={uploadHandler}
          onClearPreview={clearHandler}
          onOpenChecklist={() => setChecklistOpen(true)}
        />

        <AboutSection
          previewUrl={previews['boutique-interior']?.url}
          googlePhoto={googlePhotosBySlot['boutique-interior']}
          isLoadingGoogle={googleMapsData.status === 'loading'}
          googleMapsUrl={googleMapsData.placeInfo?.googleMapsURI}
          onUploadFile={uploadHandler}
          onClearPreview={clearHandler}
        />

        <CollectionsSection
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          previews={previews}
          googlePhotosBySlot={googlePhotosBySlot}
          isLoadingGoogle={googleMapsData.status === 'loading'}
          onUploadFile={uploadHandler}
          onClearPreview={clearHandler}
        />

        <CatalogueSection
          activeCategory={activeCategory}
          onResetCategory={() => setActiveCategory('all')}
          onInspectProduct={setSelectedProduct}
          previews={previews}
          googlePhotosBySlot={googlePhotosBySlot}
          isLoadingGoogle={googleMapsData.status === 'loading'}
          onUploadFile={uploadHandler}
          onClearPreview={clearHandler}
        />

        <WhyChooseSection />

        <GallerySection
          onOpenLightbox={setLightboxPlate}
          onOpenChecklist={() => setChecklistOpen(true)}
          previews={previews}
          googlePhotosBySlot={googlePhotosBySlot}
          googleStatus={googleMapsData.status}
          googlePhotoCount={googleMapsData.photos.length}
          googleMapsUrl={googleMapsData.placeInfo?.googleMapsURI}
          googleErrorMessage={googleMapsData.errorMessage}
          onRetryGoogle={googleMapsData.retry}
          onUploadFile={uploadHandler}
          onClearPreview={clearHandler}
        />

        <ContactSection placeInfo={googleMapsData.placeInfo} />
      </main>

      <Footer
        onOpenChecklist={() => setChecklistOpen(true)}
        previewCount={previewCount}
        googlePhotoCount={googleMapsData.photos.length}
        googleMapsUrl={googleMapsData.placeInfo?.googleMapsURI}
      />

      <ProductModal
        product={selectedProduct}
        previewUrl={selectedProduct ? previews[selectedProduct.slotId]?.url : undefined}
        googlePhoto={
          selectedProduct ? googlePhotosBySlot[selectedProduct.slotId] : undefined
        }
        onClose={() => setSelectedProduct(null)}
        onUploadFile={uploadHandler}
        onClearPreview={clearHandler}
      />

      <Lightbox
        plates={GALLERY_PLATES}
        activePlate={lightboxPlate}
        previews={previews}
        googlePhotosBySlot={googlePhotosBySlot}
        onSelectPlate={setLightboxPlate}
        onClose={() => setLightboxPlate(null)}
        onUploadFile={uploadHandler}
        onClearPreview={clearHandler}
      />

      <PhotoChecklistModal
        open={checklistOpen}
        previews={previews}
        onClose={() => setChecklistOpen(false)}
        onUploadFile={setSlotPhoto}
        onClearPreview={clearSlotPhoto}
        onClearAll={clearAllPhotos}
      />
    </div>
  );
}

/** Mounted strictly inside <APIProvider> so useMapsLibrary never runs without context */
function ConnectedBoutiqueApp({ quotaExceeded }: { quotaExceeded: boolean }) {
  const googleMapsData = useGoogleMapsPhotos(true);
  return (
    <BoutiqueView googleMapsData={googleMapsData} quotaExceeded={quotaExceeded} />
  );
}

export default function App() {
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
    | string
    | undefined;
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  if (mapsApiKey) {
    return (
      <APIProvider apiKey={mapsApiKey} language="en" region="IN">
        <ConnectedBoutiqueApp quotaExceeded={quotaExceeded} />
      </APIProvider>
    );
  }

  return (
    <BoutiqueView googleMapsData={EMPTY_MAPS_DATA} quotaExceeded={quotaExceeded} />
  );
}
