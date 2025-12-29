import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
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
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Products />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
