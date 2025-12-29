import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions - Requelizer</title>
        <meta name="description" content="Requelizer Terms and Conditions - Read our terms of service and conditions of use." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-24 md:py-32">
          <div className="container mx-auto px-6 max-w-4xl">
            <h1 className="font-serif text-4xl md:text-5xl font-light mb-8">Terms & Conditions</h1>
            <p className="font-sans text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>
            
            <div className="prose prose-slate max-w-none">
              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">1. Acceptance of Terms</h2>
                <p className="font-sans text-muted-foreground leading-relaxed">
                  By accessing and using Requelizer's website, you accept and agree to be bound by these Terms and Conditions.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">2. Products and Pricing</h2>
                <p className="font-sans text-muted-foreground leading-relaxed mb-4">
                  We reserve the right to:
                </p>
                <ul className="font-sans text-muted-foreground list-disc list-inside space-y-2 mb-4">
                  <li>Modify product prices at any time</li>
                  <li>Limit quantities of products purchased</li>
                  <li>Refuse or cancel orders at our discretion</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">3. Payment</h2>
                <p className="font-sans text-muted-foreground leading-relaxed">
                  All payments are processed securely through our payment gateway partners. 
                  We accept major credit cards, debit cards, and other payment methods as displayed during checkout.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">4. Shipping and Delivery</h2>
                <p className="font-sans text-muted-foreground leading-relaxed mb-4">
                  Shipping terms:
                </p>
                <ul className="font-sans text-muted-foreground list-disc list-inside space-y-2 mb-4">
                  <li>Delivery times are estimates and not guaranteed</li>
                  <li>Shipping costs are calculated at checkout</li>
                  <li>We are not responsible for delays caused by shipping carriers</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">5. Returns and Refunds</h2>
                <p className="font-sans text-muted-foreground leading-relaxed">
                  Please refer to our Return Policy for details on returns and refunds. 
                  Products must be returned in original condition within the specified time period.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">6. Limitation of Liability</h2>
                <p className="font-sans text-muted-foreground leading-relaxed">
                  Requelizer shall not be liable for any indirect, incidental, or consequential damages 
                  arising from the use of our products or website.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">7. Contact Us</h2>
                <p className="font-sans text-muted-foreground leading-relaxed">
                  For questions about these Terms, contact us at{" "}
                  <a href="mailto:legal@requelizer.com" className="text-primary hover:underline">
                    legal@requelizer.com
                  </a>
                </p>
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Terms;

