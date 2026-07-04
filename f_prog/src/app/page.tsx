import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import Features from "@/components/Features";
import ProductShowcase from "@/components/ProductShowcase";
import Benefits from "@/components/Benefits";
import PersonalizedApp from "@/components/PersonalizedApp";
import DemoVideo from "@/components/DemoVideo";
import Testimonials from "@/components/Testimonials";
import WhyChoose from "@/components/WhyChoose";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <Features />
        <ProductShowcase />
        <Benefits />
        <PersonalizedApp />
        <Testimonials />
        <DemoVideo />
        <WhyChoose />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
