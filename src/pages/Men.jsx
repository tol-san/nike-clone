import React from "react";
import HeroLargVdo from "../components/ui/HeroLargVdo";
import vdo from "../assets/men/men_video_1.mp4";
import TopNavigation from "../components/layout/Header/TopNavigation";
import MainNavigation from "../components/layout/Header/MainNavigation";
import NewsSwiper from "../components/sections/NewsSwiper";
import PageNavigation from "../components/sections/PageNavigation";
const Men = () => {
  return (
    <>
      <TopNavigation />
      <MainNavigation />
      <NewsSwiper />
      <PageNavigation />
      <HeroLargVdo vdo={vdo} />
    </>
  );
};

export default Men;
