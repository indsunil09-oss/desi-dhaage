import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CatalogueSection } from './components/CatalogueSection';
import { CollectionsSection } from './components/CollectionsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Lightbox } from './components/Lightbox';
import { ProductModal } from './components/ProductModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import { GALLERY_PLATES } from './data/gallery';
import type { GalleryPlate, ProductItem } from './types';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [lightboxPlate, setLightboxPlate] = useState<GalleryPlate | null>(null);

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
      <Header />

      <main>
        <Hero />

        <AboutSection />

        <CollectionsSection
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        <CatalogueSection
          activeCategory={activeCategory}
          onResetCategory={() => setActiveCategory('all')}
          onInspectProduct={setSelectedProduct}
        />

        <WhyChooseSection />

        <GallerySection onOpenLightbox={setLightboxPlate} />

        <ContactSection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <Lightbox
        plates={GALLERY_PLATES}
        activePlate={lightboxPlate}
        onSelectPlate={setLightboxPlate}
        onClose={() => setLightboxPlate(null)}
      />
    </div>
  );
}
