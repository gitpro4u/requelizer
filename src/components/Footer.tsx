const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="font-serif text-xl font-medium tracking-tight text-foreground">
            requelizer
          </a>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-sans text-muted-foreground">
            <a href="#products" className="hover:text-foreground transition-colors duration-300">
              Products
            </a>
            <a href="#about" className="hover:text-foreground transition-colors duration-300">
              About
            </a>
            <a href="#contact" className="hover:text-foreground transition-colors duration-300">
              Contact
            </a>
            <a href="/privacy-policy" className="hover:text-foreground transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-foreground transition-colors duration-300">
              Terms
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs font-sans text-muted-foreground">
            © 2024 Requelizer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
