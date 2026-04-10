import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TopServices from "@/components/TopServices";
import AllServices from "@/components/AllServices";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TopServices />
      <AllServices />
      <HowItWorks />
      <Footer />
    </div>
  );
};

export default Index;
