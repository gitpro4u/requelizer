import { Button } from "@/components/ui/button";
import { Mail, Instagram, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-xs font-sans tracking-[0.3em] uppercase opacity-70 mb-4">
            Get in Touch
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-6">
            We'd Love to Hear
            <br />
            <span className="italic">From You</span>
          </h2>
          <p className="font-sans opacity-80 leading-relaxed mb-10">
            Have questions about our products or want to know more about Requelizer? 
            Reach out to us and we'll get back to you as soon as possible.
          </p>

          {/* Contact Options */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              variant="outline" 
              size="lg"
              className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary tracking-widest uppercase text-xs font-sans"
              asChild
            >
              <a href="mailto:hello@requelizer.com">
                <Mail className="w-4 h-4 mr-2" />
                Email Us
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary tracking-widest uppercase text-xs font-sans"
              asChild
            >
              <a href="tel:+919876543210">
                <Phone className="w-4 h-4 mr-2" />
                Call Us
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6">
            <a 
              href="#" 
              className="opacity-70 hover:opacity-100 transition-opacity duration-300"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
