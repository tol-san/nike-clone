import MainNavigation from "../components/layout/Header/MainNavigation";
import TopNavigation from "../components/layout/Header/TopNavigation";
import HeroSection from "../components/sections/HeroSection";
import SpotlightSection from "../components/sections/SpotlightSection";

const HomePage = () => {
  return (
    <>
      <TopNavigation />
      <MainNavigation />
      <HeroSection/>
      <SpotlightSection/>
    </>
  );
};

export default HomePage;
