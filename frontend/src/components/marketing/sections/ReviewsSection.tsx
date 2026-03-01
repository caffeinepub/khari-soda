import { Card, CardContent } from '@/components/ui/card';

const reviews = [
  'Best drink for summer refreshment.',
  'Strong fizz and great taste.',
  'Simple, traditional, and refreshing.',
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Customer <span className="text-brand-green">Experiences</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Customers appreciate Khari Soda for its authentic taste and instant
            cooling effect.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="fade-in border-2 border-brand-green/20 hover:border-brand-green/40 transition-colors"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="text-brand-yellow text-4xl mb-4">"</div>
                <p className="text-lg text-foreground/80 italic">{review}</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-brand-yellow fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
