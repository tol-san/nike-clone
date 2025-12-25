// import   { useRef } from "react"; 
// import { Swiper, SwiperSlide } from "swiper/react";

// import vdo1 from "../../assets/videos/video1.mp4";
// import vdo2 from "../../assets/videos/video2.mp4";
// import vdo3 from "../../assets/videos/video3.mp4";

// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/navigation";

// import "./style.css";

// import { Autoplay, Pagination, Navigation } from "swiper/modules";

// export default function App() {
//   const progressCircle = useRef(null);
//   const progressContent = useRef(null);

//   const onAutoplayTimeLeft = (s, time, progress) => {
//     progressCircle.current.style.setProperty("--progress", 1 - progress);
//     progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
//   };

//   return (
//     <>
//       <Swiper
//         spaceBetween={30}
//         centeredSlides={true}
//         autoplay={{
//           delay: 8000, 
//           disableOnInteraction: false,
//         }}
//         pagination={{
//           clickable: true,
//         }}
//         navigation={true}
//         modules={[Autoplay, Pagination, Navigation]}
//         onAutoplayTimeLeft={onAutoplayTimeLeft}
//         className="mySwiper"
//       >
//         <SwiperSlide>
//           <video
//             autoPlay
//             src={vdo1}
//             muted
//             style={{ width: "100%", height: "auto" }}
//           />
//         </SwiperSlide>

//         <SwiperSlide>
//           <video
//             src={vdo2}
//             controls
//             muted
//             style={{ width: "100%", height: "auto" }}
//           />
//         </SwiperSlide>

//         <SwiperSlide>
//           <video
//             src={vdo3}
//             controls
//             muted
//             style={{ width: "100%", height: "auto" }}
//           />
//         </SwiperSlide>

//         <div className="autoplay-progress">
//           <svg viewBox="0 0 48 48" ref={progressCircle}>
//             <circle cx="24" cy="24" r="20"></circle>
//           </svg>
//           <span ref={progressContent}></span>
//         </div>
//       </Swiper>
//     </>
//   );
// }
