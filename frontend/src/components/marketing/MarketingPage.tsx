import { Navbar } from './Navbar';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { FlavoursSection } from './sections/FlavoursSection';
import { IngredientsSection } from './sections/IngredientsSection';
import { MomentsSection } from './sections/MomentsSection';
import { GallerySection } from './sections/GallerySection';
import { ReviewsSection } from './sections/ReviewsSection';
import { QualityTrustSection } from './sections/QualityTrustSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './Footer';

export function MarketingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FlavoursSection />
        <IngredientsSection />
        <MomentsSection />
        <GallerySection />
        <ReviewsSection />
        <QualityTrustSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
