const ingredients = ['Carbonated Water', 'Salt', 'Approved Flavouring Agents'];

export function IngredientsSection() {
  return (
    <section id="ingredients" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Ingredients & <span className="text-brand-green">Purity</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <div className="grid grid-cols-2 gap-4 fade-in">
            <img
              src="/assets/generated/water-splash.dim_1600x900.png"
              alt="Water Splash"
              className="w-full h-64 object-cover rounded-2xl shadow-lg"
            />
            <img
              src="/assets/generated/salt-lemon.dim_1600x900.png"
              alt="Salt and Lemon"
              className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-6 fade-in-delay">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Each bottle of Khari Soda is prepared using quality ingredients
              and hygienic processes to ensure a refreshing and reliable
              drinking experience.
            </p>

            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Ingredients:
              </h3>
              {ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 text-foreground/80"
                >
                  <div className="w-2 h-2 rounded-full bg-brand-green" />
                  <span>{ingredient}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <p className="text-2xl md:text-3xl font-bold text-brand-green">
                Simple Ingredients. Powerful Refreshment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
