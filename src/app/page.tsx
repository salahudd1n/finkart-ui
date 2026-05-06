import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GoalsSection from "@/components/GoalsSection";
import HowItWorks from "@/components/HowItWorks";
import FeatureSection from "@/components/FeatureSection";
import PopularProducts from "@/components/PopularProducts";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <GoalsSection />
        <HowItWorks />
        <FeatureSection />
        <PopularProducts />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
