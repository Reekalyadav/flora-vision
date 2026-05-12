import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import TrendingPlants from "@/components/sections/TrendingPlants";
import BestSellerSection from "@/components/sections/BestSellerSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FeaturedPlants from "@/components/sections/FeaturedPlants";
import Footer from "@/components/layout/Footer";

import { images } from "@/assets/assets";

const Home = () => {
  return (
    <>
      {/* Hero Background */}
      <div
        className="relative w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${images.bannerBg})`,
        }}
      >
        <Navbar />

        <main>
          <HeroSection />
          <TrendingPlants />
        </main>
      </div>

      {/* Other Sections */}
      <div className="bg-[#1B2316]">
        <BestSellerSection />
        <TestimonialsSection />
        <FeaturedPlants />
        <Footer />
      </div>
    </>
  );
};

export default Home;