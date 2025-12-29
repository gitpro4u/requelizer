import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - Requelizer</title>
        <meta name="description" content="Requelizer Privacy Policy - Learn how we collect, use, and protect your personal information." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-24 md:py-32">
          <div className="container mx-auto px-6 max-w-4xl">
            <h1 className="font-serif text-4xl md:text-5xl font-light mb-8">Privacy Policy</h1>
            <p className="font-sans text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>
            
            <div className="prose prose-slate max-w-none">
              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">1. Information We Collect</h2>
                <p className="font-sans text-muted-foreground leading-relaxed mb-4">
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="font-sans text-muted-foreground list-disc list-inside space-y-2 mb-4">
                  <li>Name, email address, phone number</li>
                  <li>Shipping and billing addresses</li>
                  <li>Payment information (processed securely through payment gateways)</li>
                  <li>Order history and preferences</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">2. How We Use Your Information</h2>
                <p className="font-sans text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="font-sans text-muted-foreground list-disc list-inside space-y-2 mb-4">
                  <li>Process and fulfill your orders</li>
                  <li>Send you order confirmations and updates</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Improve our products and services</li>
                  <li>Send you marketing communications (with your consent)</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">3. Data Security</h2>
                <p className="font-sans text-muted-foreground leading-relaxed">
                  We implement appropriate security measures to protect your personal information. 
                  However, no method of transmission over the Internet is 100% secure.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">4. Your Rights</h2>
                <p className="font-sans text-muted-foreground leading-relaxed mb-4">
                  You have the right to:
                </p>
                <ul className="font-sans text-muted-foreground list-disc list-inside space-y-2 mb-4">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Opt-out of marketing communications</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-serif text-2xl font-light mb-4">5. Contact Us</h2>
                <p className="font-sans text-muted-foreground leading-relaxed">
                  If you have questions about this Privacy Policy, please contact us at{" "}
                  <a href="mailto:privacy@requelizer.com" className="text-primary hover:underline">
                    privacy@requelizer.com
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

export default PrivacyPolicy;

