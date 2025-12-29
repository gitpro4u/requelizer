import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { trackPageView } from "@/lib/analytics";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <title>Requelizer - Premium Skincare for India | Face Wash & Moisturizer</title>
        <meta 
          name="description" 
          content="Discover Requelizer's unique premium skincare. Our face wash and moisturizer are crafted specifically for Indian skin. Experience luxury skincare today." 
        />
        <meta name="keywords" content="requelizer, skincare, face wash, moisturizer, premium skincare, India, natural skincare" />
        <link rel="canonical" href="https://requelizer.com" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Requelizer",
            "url": "https://requelizer.com",
            "logo": "https://requelizer.com/logo.png",
            "description": "Premium skincare products crafted specifically for Indian skin",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+91-98765-43210",
              "contactType": "customer service",
              "email": "hello@requelizer.com"
            },
            "sameAs": [
              "https://instagram.com/requelizer"
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Requelizer",
            "url": "https://requelizer.com",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://requelizer.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Requelizer Face Wash",
            "image": "https://requelizer.com/facewash.png",
            "description": "Deep Cleansing Formula - Gently removes impurities while maintaining your skin's natural moisture balance.",
            "brand": {
              "@type": "Brand",
              "name": "Requelizer"
            },
            "offers": {
              "@type": "Offer",
              "url": "https://requelizer.com/#products",
              "priceCurrency": "INR",
              "price": "899",
              "availability": "https://schema.org/InStock"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Requelizer Face Moisturizer",
            "image": "https://requelizer.com/moisturizer.png",
            "description": "Hydrating Excellence - Lightweight yet deeply nourishing formula that keeps your skin hydrated throughout the day.",
            "brand": {
              "@type": "Brand",
              "name": "Requelizer"
            },
            "offers": {
              "@type": "Offer",
              "url": "https://requelizer.com/#products",
              "priceCurrency": "INR",
              "price": "1199",
              "availability": "https://schema.org/InStock"
            }
          })}
        </script>
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Products />
          <Reviews />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
