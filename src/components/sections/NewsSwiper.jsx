import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./newsSwiper.css";
import { Autoplay } from "swiper/modules";

const NewsSwiper = () => {
  return (
    <div className="bg-nike-gray-200 py-5">
      <Swiper
        spaceBetween={30}
        speed={500}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>Extra 25% Off Select Styles: Use code STRONG</SwiperSlide>
        <SwiperSlide>Shop New Arrivals</SwiperSlide>
        <SwiperSlide>Send a Gift Card</SwiperSlide>
        <SwiperSlide>Members: Free Shipping on Orders $50+</SwiperSlide>
    
      </Swiper>
    </div>
  );
};

export default NewsSwiper;

