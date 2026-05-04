import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";


import A1 from "../assets/A1.png";
import A2 from "../assets/A2.webp";
import A3 from "../assets/A3.jpg";
import A4 from "../assets/A4.jpg";
import A5 from "../assets/A5.webp";
import A6 from "../assets/A6.webp";

const images = [A1, A2, A3, A4, A5, A6];

const HeroSlider = () => {
  return (
    <div className="relative max-w-[1300px] mx-auto mt-6">

  <Swiper
    modules={[Autoplay, Pagination]}
    slidesPerView={1}
    loop={true}
    autoplay={{ delay: 3000 }}
    pagination={{ clickable: true }}
    className="rounded-2xl overflow-hidden"
  >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt="banner"
              className="w-full h-[450px] object-cover rounded-2xl"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;