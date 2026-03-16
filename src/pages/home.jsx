import Navbar from "../components/landing/Navbar";
import HeroSection from "../components/landing/HeroSection";
import AboutSection from "../components/landing/AboutSection";
import TokenInfoSection from "../components/landing/TokenInfoSection";
import CommunitySection from "../components/landing/CommunitySection";
import MemeGallery from "../components/landing/MemeGallery";
import RoadmapSection from "../components/landing/RoadmapSection";
import BuySection from "../components/landing/BuySection";
import Footer from "../components/landing/Footer";
import FloatingPepes from "../components/landing/FloatingPepes";

export default function Home() {
  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden" style={{ scrollBehavior: "smooth" }}>
      <FloatingPepes />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TokenInfoSection />
      <CommunitySection />
      <MemeGallery />
      <RoadmapSection />
      <BuySection />
      <Footer />
    </div>
  );
}