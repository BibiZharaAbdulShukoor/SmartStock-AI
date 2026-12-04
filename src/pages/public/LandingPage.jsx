import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import HeroSection from "../../components/common/landing/HeroSection";
import ServicesSection from "../../components/common/landing/ServicesSection";
import FeaturedCollection from "../../components/common/landing/FeaturedCollection";
import AboutSection from "../../components/common/landing/AboutSection";
import WhyChooseUs from "../../components/common/landing/WhyChooseUs";
import TestimonialsSection from "../../components/common/landing/TestimonialsSection";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      <Navbar />

      <main>
        <HeroSection />

        <ServicesSection />

        <FeaturedCollection />

        <AboutSection />

        <WhyChooseUs />

        <TestimonialsSection />
      </main>

      <Footer />
    </div>
  );
}

export default LandingPage;
