import HeroSection from "../components/HeroSection";
import CafeHighlights from "../components/CafeHighlights";
import HomeMenu from "../components/HomeMenu";
import HomeStays from "../components/HomeStays";
import HomeExplore from "../components/HomeExplore";
import VisitSection from "../components/VisitSection";

const heroImage = {
  src: "/images/hero-night.jpg",
  alt: "Wooden riverside café and stay with glowing windows and fairy lights beside the Parvati River at dusk",
};

export default function Home() {
  return (
    <main>
      <HeroSection image={heroImage} />
      <CafeHighlights />
      <HomeMenu />
      <HomeStays />
      <HomeExplore />
      <VisitSection />
    </main>
  );
}