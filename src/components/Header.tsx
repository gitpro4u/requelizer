import { useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="group fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm border-b border-transparent hover:bg-white/95 hover:border-border/50 transition-all duration-300">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a 
            href="/" 
            className="font-serif text-2xl md:text-3xl font-medium tracking-tight text-white group-hover:text-foreground transition-colors duration-300"
            aria-label="Requelizer Home"
          >
            requelizer
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            <a 
              href="#products" 
              className="text-sm font-sans tracking-wide text-white/90 group-hover:text-foreground transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-foreground focus:ring-offset-2 focus:ring-offset-transparent rounded"
              aria-label="Navigate to Products section"
            >
              Products
            </a>
            <a 
              href="#about" 
              className="text-sm font-sans tracking-wide text-white/90 group-hover:text-foreground transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-foreground focus:ring-offset-2 focus:ring-offset-transparent rounded"
              aria-label="Navigate to About section"
            >
              About
            </a>
            <a 
              href="#contact" 
              className="text-sm font-sans tracking-wide text-white/90 group-hover:text-foreground transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-foreground focus:ring-offset-2 focus:ring-offset-transparent rounded"
              aria-label="Navigate to Contact section"
            >
              Contact
            </a>
            
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white group-hover:text-foreground transition-colors duration-300"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-sans">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Right Section */}
          <div className="flex md:hidden items-center gap-4">
            {/* Cart Button Mobile */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white group-hover:text-foreground transition-colors duration-300"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-sans">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              className="p-2 text-white group-hover:text-foreground transition-colors duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pt-6 pb-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <a 
                href="#products" 
                className="text-sm font-sans tracking-wide text-white/90 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </a>
              <a 
                href="#about" 
                className="text-sm font-sans tracking-wide text-white/90 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="#contact" 
                className="text-sm font-sans tracking-wide text-white/90 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
