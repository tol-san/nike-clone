import MainNavigation from "../components/navigation/MainNavigation";
import TopNavigation from "../components/navigation/TopNavigation";
import Slide from "../components/Hero/Slide";
import HeroSection from "../components/sections/HeroSection";
import SpotlightSection from "../components/sections/SpotlightSection";
import {products } from './spotlightData'

const Home = () => {
  return (
    <>
      <TopNavigation />
      <MainNavigation />
      <HeroSection />
      <SpotlightSection data={products} />
    </>
  );
};

export default Home;
