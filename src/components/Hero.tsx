import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 bg-background">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
          style={{ objectPosition: 'center center' }}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
          {/* Fallback for browsers that don't support video */}
          Your browser does not support the video tag.
        </video>
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40" />
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <span 
            className="inline-block text-xs font-sans tracking-[0.3em] uppercase text-white/90 mb-8 font-medium animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Premium Skincare
          </span>
          
          <h1 
            className="font-serif text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.1] mb-8 text-white animate-fade-in-up hero-headline"
            style={{ animationDelay: "0.3s" }}
          >
            <span className="block font-medium tracking-tight">Unique Premium</span>
            <span className="block italic font-light mt-2">Skincare for India</span>
          </h1>
          
          <p 
            className="font-sans text-white/95 text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto mb-12 font-light animate-fade-in-up"
            style={{ animationDelay: "0.5s" }}
          >
            Discover the art of skincare with Requelizer. Our carefully crafted face wash and moisturizer bring premium quality to your daily routine.
          </p>
          
          <div 
            className="flex flex-col sm:flex-row gap-5 justify-center mb-16 animate-fade-in-up"
            style={{ animationDelay: "0.7s" }}
          >
            <Button 
              variant="premium" 
              size="lg" 
              className="group relative bg-white text-primary hover:bg-white/95 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden"
              asChild
            >
              <a href="#products" className="relative z-10 flex items-center">
                <span className="relative z-10">Shop Now</span>
                <ArrowRight className="ml-2 w-4 h-4 transition-all duration-300 group-hover:translate-x-1 relative z-10" />
                <span className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </Button>
            <Button 
              variant="premium-outline" 
              size="lg"
              className="group relative border-2 border-white text-white hover:bg-white hover:text-primary hover:scale-105 transition-all duration-300 overflow-hidden"
              asChild
            >
              <a href="#about" className="relative z-10 flex items-center">
                <span className="relative z-10">Learn More</span>
                <ArrowRight className="ml-2 w-4 h-4 transition-all duration-300 group-hover:translate-x-1 relative z-10" />
                <span className="absolute inset-0 bg-white/0 group-hover:bg-white transition-colors duration-300" />
              </a>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <button
            className="flex flex-col items-center gap-2 animate-bounce cursor-pointer group focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent rounded-lg p-2"
            style={{ animationDelay: "1s", animationDuration: "2s" }}
            onClick={() => {
              document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Scroll to products section"
            type="button"
          >
            <span className="text-xs font-sans tracking-wider uppercase text-white/70 group-hover:text-white transition-colors">
              Scroll to explore
            </span>
            <ChevronDown className="w-5 h-5 text-white/70 group-hover:text-white transition-colors animate-pulse" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
