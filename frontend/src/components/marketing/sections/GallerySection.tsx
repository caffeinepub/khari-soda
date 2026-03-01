import { MarqueeRtl } from '../MarqueeRtl';

const galleryImages = [
  '/assets/generated/gallery-01.dim_1200x800.png',
  '/assets/generated/gallery-02.dim_1200x800.png',
  '/assets/generated/gallery-03.dim_1200x800.png',
];

export function GallerySection() {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 mb-12">
        <div className="text-center fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-brand-green">Gallery</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A visual journey showcasing the freshness and appeal of Khari Soda.
          </p>
        </div>
      </div>

      <MarqueeRtl speed={25}>
        {galleryImages.map((image, index) => (
          <div
            key={index}
            className="relative w-96 h-64 mx-4 rounded-2xl overflow-hidden shadow-xl"
          >
            <img
              src={image}
              alt={`Gallery ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </MarqueeRtl>
    </section>
  );
}
