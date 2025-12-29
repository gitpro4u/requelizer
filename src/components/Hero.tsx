import { Button } from "@/components/ui/button";
import productsHero from "@/assets/products-hero.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <span 
              className="inline-block text-xs font-sans tracking-[0.3em] uppercase text-muted-foreground mb-6 animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              Premium Skincare
            </span>
            <h1 
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-6 animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              Unique Premium
              <br />
              <span className="italic">Skincare for India</span>
            </h1>
            <p 
              className="font-sans text-muted-foreground text-base md:text-lg leading-relaxed max-w-md mx-auto lg:mx-0 mb-8 animate-fade-in-up"
              style={{ animationDelay: "0.5s" }}
            >
              Discover the art of skincare with Requelizer. Our carefully crafted face wash and moisturizer bring premium quality to your daily routine.
            </p>
            <div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up"
              style={{ animationDelay: "0.7s" }}
            >
              <Button variant="premium" size="lg" asChild>
                <a href="#products">Shop Now</a>
              </Button>
              <Button variant="premium-outline" size="lg" asChild>
                <a href="#about">Learn More</a>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div 
            className="order-1 lg:order-2 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/20 rounded-lg" />
              <img 
                src={productsHero}
                alt="Requelizer Face Wash and Moisturizer - Premium Skincare Products"
                className="w-full h-auto rounded-lg shadow-2xl shadow-soft-brown/10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
