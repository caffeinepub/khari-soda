const moments = [
  {
    image: '/assets/generated/sunny-heat.dim_1600x900.png',
    slogan: 'Beat the Heat',
  },
  {
    image: '/assets/generated/outdoor-enjoyment.dim_1600x900.png',
    slogan: 'Chill Instantly',
  },
  {
    image: '/assets/generated/sunny-heat.dim_1600x900.png',
    slogan: 'Refresh Your Mood',
  },
];

export function MomentsSection() {
  return (
    <section id="moments" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Refreshment <span className="text-brand-green">Moments</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Khari Soda fits perfectly into daily life—whether it's a hot
            afternoon, a road trip break, or a refreshing pause during work.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {moments.map((moment, index) => (
            <div
              key={index}
              className="relative h-80 rounded-2xl overflow-hidden shadow-xl group fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={moment.image}
                alt={moment.slogan}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-3xl md:text-4xl font-bold text-white text-center px-4">
                  {moment.slogan}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
