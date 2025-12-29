const About = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left Column - Main Content */}
            <div>
              <span className="inline-block text-xs font-sans tracking-[0.3em] uppercase text-muted-foreground mb-4">
                Our Story
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-6 leading-tight">
                Crafted with
                <br />
                <span className="italic">Purpose</span>
              </h2>
              <p className="font-sans text-muted-foreground leading-relaxed mb-6">
                Requelizer was born from a simple belief: premium skincare shouldn't be a luxury reserved for few. We've crafted formulas specifically designed for Indian skin, using ingredients that work in harmony with our climate and lifestyle.
              </p>
              <p className="font-sans text-muted-foreground leading-relaxed">
                Every product undergoes rigorous testing to ensure it meets our standards of excellence. From the first drop of face wash to the final application of moisturizer, experience skincare that truly cares.
              </p>
            </div>

            {/* Right Column - Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-secondary/50 rounded-lg text-center">
                <span className="block font-serif text-4xl md:text-5xl text-foreground mb-2">
                  100%
                </span>
                <span className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
                  Natural Base
                </span>
              </div>
              <div className="p-6 bg-secondary/50 rounded-lg text-center">
                <span className="block font-serif text-4xl md:text-5xl text-foreground mb-2">
                  0
                </span>
                <span className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
                  Harsh Chemicals
                </span>
              </div>
              <div className="p-6 bg-secondary/50 rounded-lg text-center">
                <span className="block font-serif text-4xl md:text-5xl text-foreground mb-2">
                  2+
                </span>
                <span className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
                  Years R&D
                </span>
              </div>
              <div className="p-6 bg-secondary/50 rounded-lg text-center">
                <span className="block font-serif text-4xl md:text-5xl text-foreground mb-2">
                  ♥
                </span>
                <span className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
                  Made in India
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
