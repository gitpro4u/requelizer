import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Minus, Plus } from "lucide-react";
import { trackAddToCart, trackProductView } from "@/lib/analytics";

const products = [
  {
    id: 1,
    name: "Face Wash",
    tagline: "Deep Cleansing Formula",
    description: "Gently removes impurities while maintaining your skin's natural moisture balance. Perfect for daily use.",
    price: 899,
    image: "/facewash.png",
    hoverImage: "/facewashonhover.png",
    features: ["Gentle cleansing", "Natural ingredients", "All skin types"],
  },
  {
    id: 2,
    name: "Face Moisturizer",
    tagline: "Hydrating Excellence",
    description: "Lightweight yet deeply nourishing formula that keeps your skin hydrated throughout the day.",
    price: 1199,
    image: "/moisturizer.png",
    hoverImage: "/Moisturizerhover.png",
    features: ["Deep hydration", "Non-greasy", "SPF protection"],
  },
];

const Products = () => {
  const { addToCart } = useCart();
  const [quantities, setQuantities] = useState<Record<number, number>>({
    1: 1,
    2: 1,
  });
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const updateQuantity = (productId: number, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta),
    }));
  };

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      quantities[product.id] || 1
    );
    setQuantities((prev) => ({ ...prev, [product.id]: 1 }));
    
    // Track analytics
    trackAddToCart(product.name, product.price * (quantities[product.id] || 1));
  };

  // Track product views on mount
  useEffect(() => {
    products.forEach((product) => {
      trackProductView(product.name);
    });
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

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
          {products.map((product) => (
            <div 
              key={product.id}
              className="group bg-background rounded-lg overflow-hidden border border-border/50 hover:border-border transition-all duration-500 hover:shadow-xl hover:shadow-soft-brown/5"
            >
              {/* Product Image */}
              <div 
                className="aspect-square overflow-hidden bg-champagne relative"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <img 
                  src={hoveredProduct === product.id ? product.hoverImage : product.image}
                  alt={`Requelizer ${product.name}`}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-500"
                  loading="lazy"
                  decoding="async"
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

                {/* Price */}
                <div className="mb-6">
                  <span className="font-serif text-2xl text-foreground">
                    {formatPrice(product.price)}
                  </span>
                </div>

                {/* Quantity Selector & Add to Cart */}
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Quantity Selector */}
                  <div className="flex items-center border border-border rounded-md">
                    <button
                      onClick={() => updateQuantity(product.id, -1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-sans text-sm">
                      {quantities[product.id] || 1}
                    </span>
                    <button
                      onClick={() => updateQuantity(product.id, 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <Button
                    variant="premium"
                    className="flex-1"
                    onClick={() => handleAddToCart(product)}
                  >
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
