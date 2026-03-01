import { MarqueeRtl } from '../MarqueeRtl';

const flavours = [
  {
    name: 'Lemon Soda',
    description: 'Tangy taste with instant freshness',
    image: '/assets/generated/flavour-lemon.dim_800x1000.png',
  },
  {
    name: 'Plain Soda',
    description: 'Pure fizz with a clean finish',
    image: '/assets/generated/flavour-plain.dim_800x1000.png',
  },
  {
    name: 'Masala Soda',
    description: 'Spiced refreshment with a bold kick',
    image: '/assets/generated/flavour-masala.dim_800x1000.png',
  },
  {
    name: 'Classic Khari',
    description: 'Authentic taste loved by all',
    image: '/assets/generated/flavour-classic.dim_800x1000.png',
  },
];

export function FlavoursSection() {
  return (
    <section id="flavours" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 mb-12">
        <div className="text-center fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-brand-green">Flavours</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Discover the perfect refreshment for every moment
          </p>
        </div>
      </div>

      <MarqueeRtl speed={30}>
        {flavours.map((flavour, index) => (
          <div
            key={index}
            className="relative w-80 h-96 mx-4 rounded-2xl overflow-hidden shadow-xl group"
          >
            <img
              src={flavour.image}
              alt={flavour.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-2xl font-bold mb-2">{flavour.name}</h3>
              <p className="text-white/90">{flavour.description}</p>
            </div>
          </div>
        ))}
      </MarqueeRtl>
    </section>
  );
}
