const trustPoints = [
  {
    icon: '/assets/generated/icon-quality-checked.dim_256x256.png',
    title: 'Quality Checked',
  },
  {
    icon: '/assets/generated/icon-hygienic.dim_256x256.png',
    title: 'Hygienic Manufacturing',
  },
  {
    icon: '/assets/generated/icon-trusted-local.dim_256x256.png',
    title: 'Trusted Local Brand',
  },
];

export function QualityTrustSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Quality & <span className="text-brand-green">Trust</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="fade-in">
            <img
              src="/assets/generated/quality-manufacturing.dim_1600x900.png"
              alt="Quality Manufacturing"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-8 fade-in-delay">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Khari Soda is produced following quality standards to maintain
              safety, hygiene, and consistent taste in every bottle.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {trustPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center space-y-3 p-4 rounded-xl bg-background/50 hover:bg-background transition-colors"
                >
                  <img
                    src={point.icon}
                    alt={point.title}
                    className="w-16 h-16 object-contain"
                  />
                  <p className="font-semibold text-foreground">{point.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
