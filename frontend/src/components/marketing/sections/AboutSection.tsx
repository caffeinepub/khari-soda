import { Badge } from '@/components/ui/badge';

const keyPoints = [
  'Traditional Indian soda',
  'Instant refreshment',
  'Crisp and fizzy taste',
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About <span className="text-brand-green">Khari Soda</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          {/* Images */}
          <div className="grid grid-cols-2 gap-4 fade-in">
            <img
              src="/assets/generated/bottle-closeup.dim_1600x1000.png"
              alt="Bottle Close-up"
              className="w-full h-64 object-cover rounded-2xl shadow-lg"
            />
            <img
              src="/assets/generated/soda-pour.dim_1600x1000.png"
              alt="Soda Pour"
              className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-6 fade-in-delay">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Khari Soda is a classic carbonated beverage loved for its strong
              fizz and refreshing salt-balanced taste. Rooted in tradition, it
              continues to be a favorite choice during hot summers and outdoor
              moments.
            </p>

            <div className="flex flex-wrap gap-3">
              {keyPoints.map((point, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-4 py-2 text-sm bg-brand-green/10 text-brand-green border border-brand-green/20"
                >
                  {point}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
