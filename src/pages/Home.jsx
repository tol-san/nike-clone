import MainNavigation from "../components/navigation/MainNavigation";
import TopNavigation from "../components/layout/Header/TopNavigation";
import Slide from "../components/Hero/Slide";
import HeroSection from "../components/sections/HeroSection";
import SpotlightSection from "../components/sections/SpotlightSection";
import { products } from "./spotlightData";
import Footer from "../components/ui/Footer";

const Home = () => {
  return (
    <>
      <TopNavigation />
      <MainNavigation />
      <HeroSection />
      <SpotlightSection data={products} />
      <Footer />
    </>
  );
};

export default Home;
