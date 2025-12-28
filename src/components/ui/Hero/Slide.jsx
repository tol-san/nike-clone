import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Button from '../Button'
import {Play} from 'lucide-react'

import vdo1 from "../../../assets/videos/video1.mp4";
import vdo2 from "../../../assets/videos/video2.mp4";
import vdo3 from "../../../assets/videos/video3.mp4";
import vdo4 from "../../../assets/videos/video4.mp4";

import "swiper/css";
import "swiper/css/pagination";

import "./style.css";

import { Autoplay, Pagination } from "swiper/modules";

export default function Slide() {
  const progressCircle = useRef(null);
  const swiperRef = useRef(null);

  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
  };

  return (
    <div className="relative">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 8000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination]}
        onAutoplayTimeLeft={onAutoplayTimeLeft}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className="mySwiper"
      >
        <SwiperSlide>
          <video src={vdo1} autoPlay loop muted className="hero-video" />
          <div className="hero-overlay">
            <div className="hero-content">
              <h1 className="hero-title">COLDEST IN THE GAME</h1>
              <p className="hero-subtitle">Greatness doesn't wait for good conditions.</p>
              <div className="">
                <Button>Shop</Button>
                <Button>
                  Watch
                  <Play fill="black" size={16} className="inline ml-1.5" />
                </Button>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <video src={vdo2} autoPlay loop muted className="hero-video" />
          <div className="hero-overlay">
            <div className="hero-content">
              <h1 className="hero-title">GYM-READY GIFTS</h1>
              <p className="hero-subtitle">
                Fuel their routine with the best workout style.

              </p>
              <div className="">
                <Button>Shop Gifts</Button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <video src={vdo3} autoPlay loop muted className="hero-video" />
          <div className="hero-overlay">
            <div className="hero-content">
              <h1 className="hero-title">RUN ANYWAY</h1>
              <p className="hero-subtitle">
                Make inclement weather your advantage in the Vomero 18 GORE-TEX.
              </p>
              <div className=" uppercase">
                <Button>Shop Winter Running</Button>
                <Button>Shop Maximum Cushioning</Button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <video src={vdo4} autoPlay loop muted className="hero-video" />
          <div className="hero-overlay">
            <div className="hero-content">
              <h1 className="hero-title">BAD LUKA! NICE SHOES.</h1>
              <p className="hero-subtitle">
                Luka 5: 360° Control. Full-Length Zoom.
              </p>
              <div className="">
                <Button>Get Notification</Button>
                <Button>
                  Shop
                  <Play fill="black" size={16} className="inline ml-1.5" />
                </Button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <div className="autoplay-progress" slot="container-end">
          <svg viewBox="0 0 48 48" ref={progressCircle}>
            <circle cx="24" cy="24" r="20"></circle>
          </svg>
        </div>
      </Swiper>

      <div
        className="swiper-nav-btn swiper-nav-prev"
        onClick={() => swiperRef.current?.slidePrev()}
      >
        <ChevronLeft size={24} strokeWidth={1.4} />
      </div>

      <div
        className="swiper-nav-btn swiper-nav-next"
        onClick={() => swiperRef.current?.slideNext()}
      >
        <ChevronRight size={24} strokeWidth={1.4} />
      </div>
    </div>
  );
}
