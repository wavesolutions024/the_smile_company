import React, { useEffect, useRef } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "./HeroSection.scss";
import clinicImg1 from "../../assets/hero_section/clinic_img1.jpg";
import clinicImg2 from "../../assets/hero_section/clinic_img2.jpg";
import clinicImg3 from "../../assets/hero_section/clinic_img3.jpg";
import Button from "../button/Button";
import AOS from "aos";
import "aos/dist/aos.css";

const slides = [
  {
    image: clinicImg1,
    heading: "International Smile Makeover & Implant Center",
    para: "Experience the best in dental care with our advanced treatments and state-of-the-art facilities.",
  },
  {
    image: clinicImg2,
    heading: "International Experience First Time in Kharadi",
    para: "Discover a new standard of dental excellence in the heart of Kharadi.",
  },
  {
    image: clinicImg3,
    heading: "Advanced Dental Care. A Smile You’ll Love.",
    para: "Transform your smile with our cutting-edge dental solutions.",
  },
];

const HeroSection = () => {
   const swiperRef = useRef(null);
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 120,
    });
    AOS.refresh();
  }, []);

  const handleSlideChange = () => {
    AOS.refreshHard();
  };

  return (
    <section className="parent hero_parent">
      <Swiper
        modules={[Autoplay, Pagination]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={handleSlideChange}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop
        pagination={{ clickable: true }}
        speed={700}
        className="hero_swiper"
      >
        {slides.map(({ image, heading, para }, index) => (
          <SwiperSlide key={image}>
            <div className="hero_slide">
              <img
                src={image}
                alt={`Denza Dentistry clinic ${index + 1}`}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
              <div className="hero_overlay" aria-hidden="true" />
              <div className="hero_cont cont swiper-no-swiping">
                <p
                  className="hero_label"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  Denza Dentistry
                </p>
                <h1
                  className="hero_heading"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  {heading}
                </h1>
                <p
                  className="hero_description"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  {para}
                </p>
                <div
                  className="hero_btns"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <Button text="Book an Appointment" />
                  <a className="btn1" href="/services">
                    Our Services
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroSection;



