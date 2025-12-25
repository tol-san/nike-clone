import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import vdo1 from "../../assets/videos/video1.mp4";
import vdo2 from "../../assets/videos/video2.mp4";
import vdo3 from "../../assets/videos/video3.mp4";
import vdo4 from "../../assets/videos/video4.mp4";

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
              <h1 className="hero-title">BAD LUKA! NICE SHOES.</h1>
              <p className="hero-subtitle">
                Luka 5: 360° Control. Full-Length Zoom.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-notify">Get Notified</button>
                <button className="btn btn-watch">Watch ▶</button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <video src={vdo2} autoPlay loop muted className="hero-video" />
          <div className="hero-overlay">
            <div className="hero-content">
              <h1 className="hero-title">UNLEASH YOUR POTENTIAL</h1>
              <p className="hero-subtitle">
                Experience the next generation of performance.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-notify">Get Notified</button>
                <button className="btn btn-watch">Watch ▶</button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <video src={vdo3} autoPlay loop muted className="hero-video" />
          <div className="hero-overlay">
            <div className="hero-content">
              <h1 className="hero-title">JUST DO IT</h1>
              <p className="hero-subtitle">
                Push your limits. Break your records.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-notify">Get Notified</button>
                <button className="btn btn-watch">Watch ▶</button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <video src={vdo4} autoPlay loop muted className="hero-video" />
          <div className="hero-overlay">
            <div className="hero-content">
              <h1 className="hero-title">NEW DROP</h1>
              <p className="hero-subtitle">Latest styles. Shop now.</p>
              <div className="hero-buttons">
                <button className="btn btn-notify">Get Notified</button>
                <button className="btn btn-watch">Watch ▶</button>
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
        <ChevronRight size={24}  strokeWidth={1.4}/>
      </div>
    </div>
  );
}
