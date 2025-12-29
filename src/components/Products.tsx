import { Button } from "@/components/ui/button";
import productsHero from "@/assets/products-hero.jpg";

const products = [
  {
    id: 1,
    name: "Face Wash",
    tagline: "Deep Cleansing Formula",
    description: "Gently removes impurities while maintaining your skin's natural moisture balance. Perfect for daily use.",
    price: "₹899",
    features: ["Gentle cleansing", "Natural ingredients", "All skin types"],
  },
  {
    id: 2,
    name: "Face Moisturizer",
    tagline: "Hydrating Excellence",
    description: "Lightweight yet deeply nourishing formula that keeps your skin hydrated throughout the day.",
    price: "₹1,199",
    features: ["Deep hydration", "Non-greasy", "SPF protection"],
  },
];

const Products = () => {
  return (
    <section id="products" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-xs font-sans tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Collection
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light">
            Essentials for Your Skin
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {products.map((product, index) => (
            <div 
              key={product.id}
              className="group bg-background rounded-lg overflow-hidden border border-border/50 hover:border-border transition-all duration-500 hover:shadow-xl hover:shadow-soft-brown/5"
            >
              {/* Product Image */}
              <div className="aspect-square overflow-hidden bg-champagne">
                <img 
                  src={productsHero}
                  alt={`Requelizer ${product.name}`}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Product Info */}
              <div className="p-6 md:p-8">
                <span className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
                  {product.tagline}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-light mt-2 mb-3">
                  {product.name}
                </h3>
                <p className="font-sans text-muted-foreground text-sm leading-relaxed mb-4">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="flex flex-wrap gap-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <li 
                      key={idx}
                      className="text-xs font-sans tracking-wide px-3 py-1 bg-secondary rounded-full text-secondary-foreground"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl text-foreground">
                    {product.price}
                  </span>
                  <Button variant="premium" size="default">
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
