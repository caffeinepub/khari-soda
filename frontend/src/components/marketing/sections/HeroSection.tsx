import { Button } from '@/components/ui/button';
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion';

export function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-background.dim_1920x1080.png"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/60" />
      </div>

      {/* Floating Bubbles */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 z-10 pointer-events-none">
          <div className="bubble bubble-1" />
          <div className="bubble bubble-2" />
          <div className="bubble bubble-3" />
          <div className="bubble bubble-4" />
          <div className="bubble bubble-5" />
        </div>
      )}

      {/* Content */}
      <div className="container mx-auto px-4 z-20 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-6 fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              Pure Fizz.{' '}
              <span className="text-brand-green">Timeless Refreshment.</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto lg:mx-0">
              Khari Soda delivers a sharp, refreshing taste inspired by
              traditional Indian soda culture. Perfect for cooling down and
              refreshing your senses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={() => scrollToSection('flavours')}
                className="bg-brand-green hover:bg-brand-green/90 text-white rounded-full shadow-soft"
              >
                Explore Flavours
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('gallery')}
                className="rounded-full border-2 border-brand-green text-brand-green hover:bg-brand-green/10"
              >
                View Gallery
              </Button>
            </div>
          </div>

          {/* Bottle Image */}
          <div className="relative flex justify-center lg:justify-end fade-in-delay">
            <img
              src="/assets/generated/bottle-hero.dim_1400x1800.png"
              alt="Khari Soda Bottle"
              className="w-full max-w-md lg:max-w-lg h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
