import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import IntegrationFlow from "@/components/landing/IntegrationFlow";
import UseCases from "@/components/landing/UseCases";
import Metrics from "@/components/landing/Metrics";
import Pricing from "@/components/landing/Pricing";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <IntegrationFlow />
      <UseCases />
      <Metrics />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
