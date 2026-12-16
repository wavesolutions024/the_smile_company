import React, { useState, useRef } from "react";
import "./Home.scss";

import HeroSection from "../../comp/Hero_section/HeroSection";
import Button from "../../comp/button/Button";
import Appointment from "../../comp/appointment/Appointment";
// import abt_img from "../../assets/about_section/img5.webp";
import abt_img from "../../assets/home/creating beautiful smile.png";
// import img5 from "../../assets/about_section/img4.webp";
// import img4 from "../../assets/about_section/img5.webp";
import sirimg from "../../assets/home/sirimg.jpg";
import mam_img from "../../assets/home/mam_img.png";
import icon1 from "../../assets/about_section/medical-symbol.png";
import icon2 from "../../assets/about_section/medicine.png";
import icon3 from "../../assets/about_section/doctor.png";
// import doctorImg from "../../assets/about_page/woman_dr.jpg";

import slide_img1 from "../../assets/home/slider_img/sliderimg1.jpg";
import slide_img2 from "../../assets/home/slider_img/sliderimg2.jpeg";
import slide_img3 from "../../assets/home/slider_img/sliderimg3.jpeg";
import slide_img4 from "../../assets/home/slider_img/sliderimg4.jpeg";
import slide_img5 from "../../assets/home/slider_img/sliderimg5.jpeg";
import slide_img6 from "../../assets/home/slider_img/sliderimg6.jpeg";
import slide_img7 from "../../assets/home/slider_img/sliderimg7.jpeg";
import slide_img8 from "../../assets/home/slider_img/sliderimg8.jpeg";
import slide_img9 from "../../assets/home/slider_img/sliderimg9.jpeg";

// revuiews
import review1 from "../../assets/googel_reviews/review1.png";
import review2 from "../../assets/googel_reviews/review2.png";
import review3 from "../../assets/googel_reviews/review3.png";
import review4 from "../../assets/googel_reviews/review4.png";

import adv_tech from "../../assets/why_choose_home/advtech.png";
import inter_exp from "../../assets/why_choose_home/interexp.jpg";
import kharadi_last from "../../assets/why_choose_home/kharadilastpoint.jpg";
import patient_comfort from "../../assets/why_choose_home/patientcomfort.jpg";
import safe_hygien from "../../assets/why_choose_home/safenhygeine.png";
import transperent from "../../assets/why_choose_home/transperentnethicalcare.jpg";

import { Link } from "react-router-dom";
import { IoArrowForwardOutline } from "react-icons/io5";
import {
  FaLaptopMedical,
  FaUserMd,
  FaSmileBeam,
  FaShieldAlt,
  FaHandsHelping,
  FaStar,
} from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import before1 from "../../assets/home/b-f/1-1.jpg";
import after1 from "../../assets/home/b-f/1-2.jpg";
import before2 from "../../assets/home/b-f/2-1.jpg";
import after2 from "../../assets/home/b-f/2-2.jpg";
import before3 from "../../assets/home/b-f/3-1.jpg";
import after3 from "../../assets/home/b-f/3-2.jpg";
import before4 from "../../assets/home/b-f/4-1.jpg";
import after4 from "../../assets/home/b-f/4-2.jpg";
import before5 from "../../assets/home/b-f/5-1.jpg";
import after5 from "../../assets/home/b-f/5-2.jpg";
import before6 from "../../assets/home/b-f/6-1.jpg";
import after6 from "../../assets/home/b-f/6-2.jpg";
import before7 from "../../assets/home/b-f/7-1.jpg";
import after7 from "../../assets/home/b-f/7-2.jpg";
import before8 from "../../assets/home/b-f/8-1.jpg";
import after8 from "../../assets/home/b-f/8-2.jpg";
import before9 from "../../assets/home/b-f/9-1.jpg";
import after9 from "../../assets/home/b-f/9-3.jpg";
import before10 from "../../assets/home/b-f/10-1.jpg";
import after10 from "../../assets/home/b-f/10-2.jpg";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

import { Navigation, Autoplay } from "swiper/modules";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

import "swiper/css";
import "swiper/css/navigation";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";
import Testimonials from "../../comp/testimonials/Testimonials";
import { Helmet } from "react-helmet";
import blogs from "../../data/blogs";
import { FaQuoteLeft } from "react-icons/fa6";
import { FaQuoteRight } from "react-icons/fa6";
const Home = () => {
  // const [accordian, setLeftAccordion] = useState(0);
  const [leftAccordion, setLeftAccordion] = useState(0);
  const [rightAccordion, setRightAccordion] = useState(0);
  const [sliderPositions, setSliderPositions] = useState({});
  const sliderRefs = useRef({});

  const handleSliderMove = (e, index) => {
    e.stopPropagation();
    if (!sliderRefs.current[index]) return;

    const rect = sliderRefs.current[index].getBoundingClientRect();
    let x;

    // Handle both mouse and touch events
    if (e.clientX !== undefined) {
      x = e.clientX - rect.left;
    } else if (e.touches && e.touches[0]) {
      x = e.touches[0].clientX - rect.left;
    } else {
      return;
    }

    const percent = (x / rect.width) * 100;

    if (percent >= 0 && percent <= 100) {
      setSliderPositions((prev) => ({
        ...prev,
        [index]: percent,
      }));
    }
  };

  const accordianContent = [
    {
      title: "Which is the best dental clinic in Kharadi?",
      description:
        "Denza Dental Center is a specialist-led International Smile Makeover and Implant Centre in Kharadi, Pune, led by Dr. Hemant Thodsare and Dr. Devika Kalaskar-Thodsare, recognized for combining international clinical expertise with personalized, ethical, and evidence-based dental care.",
    },
    {
      title: "What services does Denza Dental offer?",
      description:
        "Denza Dental offers General Dental Services, Restorative Dentistry, Cosmetic Dentistry, Orthodontic Treatment, Dental Checkups, Full Mouth Rehabilitation, and kids Dentistry — all under one roof in Kharadi.",
    },
    {
      title: "Is Denza Dental the best dental implant center in Kharadi?",
      description:
        "With advanced technology such as CBCT imaging, Intra-Oral Scanning, and Dental Lasers, Denza Dental Center is trusted as a leading dental implant center in Kharadi for precise, long-lasting implant solutions.",
    },
    {
      title: "Does Denza Dental offer smile makeovers?",
      description:
        "Yes. As an International Smile Makeover Centre, Denza Dental specializes in complete smile transformations that combine cosmetic dentistry, restorative treatments, and digital smile planning for natural, confident results.",
    },
    {
      title: "What makes Denza Dental different from other clinics in Kharadi?",
      description:
        "Denza Dental stands apart through internationally experienced specialists, advanced technology, transparent and ethical treatment planning, and a comfort-first approach — making it a preferred choice among patients searching for the best dentist in Kharadi.",
    },
    {
      title: "Do you treat dental emergencies?",
      description:
        "Yes, Denza Dental Center welcomes urgent dental concerns and works to accommodate patients quickly for pain relief and emergency care.",
    },
    {
      title: "Is Denza Dental a family-friendly clinic?",
      description:
        "Yes. From kids dentistry to full mouth rehabilitation, Denza Dental Center provides gentle, personalized care for patients of every age group in Kharadi and beyond.",
    },
    {
      title:
        "Are cosmetic and smile makeover treatments safe at Denza Dental? ",
      description:
        "Absolutely. All cosmetic and smile makeover treatments follow global sterilization standards and are performed by experienced specialists using advanced, safe technology.",
    },
  ];
  const whychooseaccordianContent = [
    {
      title: "Global Dental Specialists",
      description:
        "Our team of highly qualified dentists brings international expertise and advanced clinical knowledge to every treatment. We stay updated with the latest global dental practices to ensure you receive world-class care with precision and excellence.",
      img: inter_exp,
    },
    {
      title: "Advanced Technology",
      description:
        "We use state-of-the-art dental equipment and digital technology to deliver accurate diagnoses, minimally invasive procedures, and faster recovery. Our modern approach ensures safe, efficient, and comfortable treatments for every patient.",
      img: adv_tech,
    },
    {
      title: "Patient Comfort",
      description:
        "Your comfort is at the heart of everything we do. From a welcoming environment to gentle treatment techniques, we strive to make every visit relaxing, pain-free, and stress-free for patients of all ages.",
      img: patient_comfort,
    },
    {
      title: "Safe & Hygienic",
      description:
        "We maintain the highest standards of sterilization and infection control, following strict international safety protocols. Every instrument and treatment area is thoroughly sanitized to ensure a clean and safe environment.",
      img: safe_hygien,
    },
    {
      title: "Transparent & Ethical Care",
      description:
        "We believe in honesty, integrity, and clear communication. You'll receive detailed treatment explanations, transparent pricing, and personalized care recommendations—without unnecessary procedures or hidden costs.",
      img: transperent,
    },
    {
      title: "Kharadi Smile Expertss ",
      description:
        "Patients across Kharadi and Pune choose Denza Dental Center as their preferred International Smile Makeover and Implant Centre — recognized as the Best Dental Clinic in Kharadi for combining internationally trained specialists, transparent pricing, and advanced technology under one roof. ",
      img: kharadi_last,
    },
  ];

  const data = [
    { before: before1, after: after1 },
    { before: before2, after: after2 },
    { before: before3, after: after3 },
    { before: before4, after: after4 },
    { before: before5, after: after5 },
    { before: before6, after: after6 },
    { before: before7, after: after7 },
    { before: before8, after: after8 },
    { before: before9, after: after9 },
    { before: before10, after: after10 },
  ];

  const counter = [
    {
      title: "Happy Patients",
      count: 15,
      suffix: "K",
      icon: icon1,
    },
    {
      title: "Dental Specialists",
      count: 15,
      suffix: "",
      icon: icon2,
    },
    {
      title: "Winning Awards",
      count: 10,
      icon: icon3,
    },
  ];

  const clinicImages = [
    slide_img1,
    slide_img2,
    slide_img3,
    slide_img4,
    slide_img5,
    slide_img6,
    slide_img7,
    slide_img8,
    slide_img9,
  ];

  const featureCards = [
    {
      title: "Smile Makeover Center",
      icon: <FaSmileBeam />,
    },
    {
      title: "Specialist Implant Center",
      icon: <FaUserMd />,
    },
    {
      title: "Painless Root Canal Center",
      icon: <FaHandsHelping />,
    },
    {
      title: "Advanced Technology",
      icon: <FaLaptopMedical />,
    },
    {
      title: "Expert Dentists",
      icon: <FaUserMd />,
    },
    // {
    //   title: "Painless Treatment",
    //   icon: <FaSmileBeam />,
    // },
    {
      title: "High Hygiene Standards",
      icon: <FaShieldAlt />,
    },
    {
      title: "Personalized Care",
      icon: <FaHandsHelping />,
    },
    {
      title: "Trusted by Patients",
      icon: <FaStar />,
    },
    {
      title: "World-Class Dentistry",
      icon: <FaLaptopMedical />,
    },
    {
      title: "International Expertise",
      icon: <FaUserMd />,
    },
    {
      title: "Global Sterilization Standards",
      icon: <FaShieldAlt />,
    },
    {
      title: "Comfort-First Care",
      icon: <FaSmileBeam />,
    },
    {
      title: "Safe & Gentle Procedures",
      icon: <FaShieldAlt />,
    },
    {
      title: "Excellence in Every Smile",
      icon: <FaStar />,
    },
    {
      title: "Child-Friendly Dental Care",
      icon: <FaSmileBeam />,
    },
  ];

  const textTestimonials = [
    {
      img1: review1,
      img2: review2,
    },
    {
      img1: review3,
      img2: review4,
    },
  ];

  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.3,
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 120,
    });
    AOS.refresh();
  }, []);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": "https://www.denzadental.com/#dentist",

    name: "Denza Dental Center",

    description:
      "Denza Dental Center is a multispecialty dental clinic in Kharadi, Pune offering dental implants, smile makeovers, root canal treatment, full mouth rehabilitation, cosmetic dentistry, orthodontics, kids dentistry and advanced dental care.",

    url: "https://www.denzadental.com/",
    telephone: "+91-7028131132",

    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Office No. 111, First Floor, Zen Square, Opp. Marvel Enigma, Kharadi",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411014",
      addressCountry: "IN",
    },

    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:00",
    },

    sameAs: [
      "https://www.facebook.com/people/Denza-Dental-Center/61575538874507/",
      "https://www.instagram.com/denzadentalcenter/",
      "https://www.youtube.com/@DenzaDentalCenter",
    ],

    image: "https://www.denzadental.com/og-image.jpg",

    logo: {
      "@type": "ImageObject",
      url: "https://www.denzadental.com/og-image.jpg",
    },

    hasMap: "https://maps.app.goo.gl/MgrEKEfafiLS9KiN9",

    employee: [
      {
        "@type": "Person",
        name: "Dr. Hemant Suresh Thodsare",
        jobTitle: "Co-founder, Prosthodontist & Implantologist",
        worksFor: {
          "@id": "https://www.denzadental.com/#dentist",
        },
      },
      {
        "@type": "Person",
        name: "Dr. Devika Kalaskar-Thodsare",
        jobTitle: "Co-founder, Endodontist & Esthetic Dentist",
        worksFor: {
          "@id": "https://www.denzadental.com/#dentist",
        },
      },
    ],

    areaServed: {
      "@type": "City",
      name: "Pune",
    },
  };

  const moveSlider = (index, direction) => {
    setSliderPositions((prev) => {
      const current = prev[index] ?? 50;

      const newPosition =
        direction === "left"
          ? Math.max(current - 10, 0)
          : Math.min(current + 10, 100);

      return {
        ...prev,
        [index]: newPosition,
      };
    });
  };

  return (
    <>
      <Helmet>
        <title>
          Denza Dental Center | Best Smile Makeover And Implant Center Of
          Kharadi Pune
        </title>

        <meta
          name="description"
          content="Denza Dental Center is a multispecialty dental clinic in Kharadi, Pune offering dental implants, smile makeovers, root canal treatment, full mouth rehabilitation, cosmetic dentistry, orthodontics, kids dentistry and advanced dental care."
        />
        <meta
          name="keywords"
          content="Denza Dental Center, Denza Dental, Denza Dentistry, Denza Dental Center Kharadi, Denza Dental Center Pune, dental clinic in Kharadi Pune, dentist in Kharadi Pune, best dental clinic in Kharadi, dentist near Marvel Enigma Kharadi, dental clinic near Marvel Enigma, multispecialty dental clinic Kharadi, dental implants Kharadi Pune, dental implant centre Kharadi, dental implants Pune, smile makeover Kharadi Pune, smile makeover Pune, smile designing Kharadi, cosmetic dentistry Kharadi Pune, cosmetic dentist Kharadi, root canal treatment Kharadi Pune, root canal dentist Kharadi, full mouth rehabilitation Kharadi, full mouth rehabilitation Pune, restorative dentistry Kharadi, restorative dentistry Pune, orthodontist Kharadi Pune, orthodontic treatment Kharadi, kids dentist Kharadi Pune, kids dentistry Pune, dental checkup Kharadi, preventive dentistry Kharadi, teeth cleaning Kharadi Pune, GBT cleaning Pune, dental laser treatment Kharadi, CBCT dental scan Pune, intraoral scanning Pune, digital dentistry Kharadi, advanced dental clinic Pune, sedation dentistry Pune, international smile makeover centre Pune, international dental centre Pune, dental care Kharadi Pune, "
        />

        <script type="application/ld+json">{JSON.stringify(schema)}</script>

        <link rel="canonical" href="https://www.denzadental.com/" />

        <meta property="og:type" content="website" />

        <meta property="og:site_name" content="Denza Dental Center" />

        <meta
          property="og:title"
          content="DENZA DENTAL CENTER | BEST SMILE MAKEOVER AND IMPLANT CENTER OF KHARADI PUNE"
        />

        <meta
          property="og:description"
          content="Comprehensive dental care in Kharadi, Pune including dental implants, smile makeovers, root canal treatment, full mouth rehabilitation, cosmetic dentistry, orthodontics, kids dentistry and advanced dental technology."
        />

        <meta property="og:url" content="https://www.denzadental.com/" />

        <meta
          property="og:image"
          content="https://www.denzadental.com/og-image.jpg"
        />

        <meta
          property="og:image:alt"
          content="Denza Dental Center - Dental Clinic in Kharadi, Pune"
        />

        <meta property="og:locale" content="en_IN" />
      </Helmet>

      <HeroSection />

      <div
        className="about_section_parent bg-img-cover parent"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="about_section_cont cont">
          <div className="abt_top_sec">
            <div className="ab_left">
              <div className="image">
                <img src={abt_img} alt="" />

                {/* <div className="round_image">
                  <img src={img5} alt="" />
                </div> */}
              </div>
            </div>
            <div className="ab_right">
              <h1>
                Creating Beautiful Smiles Through{" "}
                <span className="strongg">Excellence, Innovation & Care</span>
              </h1>
              <p>
                At <b>Denza Dental Center</b>, we believe every smile deserves
                exceptional care. Guided by excellence, driven by innovation,
                and delivered with compassion, we provide personalized dental
                treatments tailored to every patient's needs. From preventive
                care and cosmetic dentistry to advanced restorative procedures,
                our experienced team is committed to helping you achieve a
                healthy, confident smile in a comfortable and welcoming
                environment.
              </p>
              <Button text="Book an Appointment" />
            </div>
          </div>

          {/* <div class="th_section">
            <h2 className="abt_th_h">
              <FaQuoteLeft /> Best Dental Clinic in Kharadi, Pune —
              International Smile Makeover & Implant Centre <FaQuoteRight />
            </h2>
            <p>
              Proudly located in Kharadi, Pune, Denza Dental Center is
              recognized by patients as the Best Dental Clinic in Kharadi and
              the Best International Smile Makeover Centre in the region —
              bringing together internationally trained specialists, advanced
              implant technology, and a comfort-first approach for every patient
              who walks through our doors.
            </p>
          </div> */}
        </div>
      </div>

      <div className="home-counter">
        <div className="home-counter__items" ref={ref}>
          {counter.map((item, index) => (
            <div className="home-counter__item" key={index}>
              <div className="home-counter__content">
                <h1 className="home-counter__value">
                  {inView && (
                    <CountUp start={0} end={item.count} duration={2} />
                  )}
                  {item.suffix || ""}+
                </h1>

                <span className="home-counter__label">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* meet our doctors */}
      <section className="top_dentists" data-aos="fade-up" data-aos-delay="100">
        <div className="container">
          <div className="top_dentists_wrapper">
            {/* Left Images */}
            <div className="dentists_images">
              <div className="img_box">
                <img src={sirimg} alt="Doctor" />
              </div>

              <div className="img_box">
                <img src={mam_img} alt="Doctor" />
              </div>
            </div>

            {/* Right Content */}
            <div className="dentists_content">
              <h2>
                Meet Our Skilled <span className="strongg">Dental Experts</span>
              </h2>

              <p
                style={{
                  color: "var(--accent)",
                  fontSize: "20px",
                  fontWeight: "600",
                }}
              >
                Trusted Dental Experts Dedicated to Your Smile
              </p>

              <p>
                At <b style={{ color: "var(--accent)" }}>Denza Dental</b>,
                exceptional care begins with experienced hands.
                <b style={{ color: "var(--accent)" }}>
                  Dr. Hemant Thodsare
                </b>{" "}
                and{" "}
                <b style={{ color: "var(--accent)" }}>
                  Dr. Devika Kalaskar- Thodsare
                </b>{" "}
                are committed to providing personalized, ethical, and
                evidence-based dental care for patients of all ages. With a
                patient-first approach and a passion for clinical excellence,
                they combine advanced dental techniques with compassionate care
                to deliver comfortable, precise, and long-lasting treatment
                outcomes. Whether it's preventive care, cosmetic smile
                enhancements, restorative procedures, or comprehensive dental
                treatments, their focus is on helping every patient achieve a
                healthy, confident smile in a welcoming and stress-free
                environment.
              </p>

              <Button
                text="About Us"
                path="/about-us"
                style={{ width: "100%" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* blog and news */}

      {/* <div
        className="blog_parent parent"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div className="overlay bg-img-cover"></div>
        <div className="blog_cont cont">
          <div className="top_bar">
            <h1>Blog And News</h1>
            <Button text="Read More" path="/blogs" />
          </div>

          <div className="blog_cards">
            {blogs.map((blog) => (
              <div className="card" key={blog.id}>
                <div
                  className="image bg-img-cover"
                  style={{ backgroundImage: `url(${blog.image})` }}
                >
                  <p className="date">{blog.date}</p>
                </div>
                <h1 className="blog_heading">{blog.title}</h1>
                <p>{blog.excerpt}</p>
                <Link to={`/blog-details/${blog.id}`} className="arrow">
                  <IoArrowForwardOutline />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      {/* video testimonials */}
      <div data-aos="fade-up" data-aos-delay="400">
        <Testimonials />
      </div>

      {/* appointment page */}
      <Appointment data-aos="fade-up" data-aos-delay="500" />

      {/* text testimonial */}
      <div
        className="text_testimonial_parent parent"
        data-aos="fade-up"
        data-aos-delay="450"
      >
        <div className="text_testimonial_cont cont">
          <div className="section_header">
            <h1>Testimonials</h1>
            <p>What our clients say about us</p>
          </div>

          <div className="testimoneal_listing">
            <Swiper
              modules={[Pagination, Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              pagination={{ clickable: true }}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              centeredSlides={true}
            >
              {textTestimonials.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="testimonial_card">
                    <div className="testimonial_boxes1">
                      <img src={item.img1} alt="testimonial" />
                    </div>

                    <div className="testimonial_boxes2">
                      <img src={item.img2} alt="testimonial" />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      {/* fetures */}
      <div className="feature_cards_parent parent ">
        <div className="features_overlay bg-img-cover"></div>
        <div className="feature_cards_cont cont">
          <div className="section_header">
            <h1 data-aos="fade-up" data-aos-delay="100">
              Exceptional Dental Care With{" "}
              <span className="strongg"> Every Visit</span>
            </h1>
            <p data-aos="fade-up" data-aos-delay="200">
              Our promise: modern treatments, expert teams, and comfort-centered
              care for every patient.
            </p>
          </div>

          <div
            className="feature_cards"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            {featureCards.map((item, index) => (
              <div className="feature_card" key={index}>
                <div className="icon">{item.icon}</div>
                <span>{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* why choose us */}
      <section
        className="why-choose-cards parent"
        aria-labelledby="why-choose-heading"
      >
        <div className="why-choose-cards__container cont">
          <h1  data-aos="fade-up">
            Why Choose <span className="strongg">Denza Dental Care</span>
          </h1>
          <div className="why-choose-cards__grid">
            {whychooseaccordianContent.map((item, index) => (
              <article
                className="why-choose-cards__card"
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <img src={item.img} alt="" aria-hidden="true" />
                <div className="why-choose-cards__overlay" aria-hidden="true" />
                <div className="why-choose-cards__content">
                  <h2>{item.title.trim()}</h2>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* before after gallery */}
      <div
        class="parent before_after_gallery_parent"
        data-aos="fade-up"
        data-aos-delay="600 "
        style={{ background: "var(--background)" }}
      >
        <div class="cont before_after_gallery_cont">
          <div className="results-section">
            <div className="header">
              <h1>
                Real People <span className="strongg">Real Results</span>
              </h1>
              <div className="nav-buttons">
                <button className="prev">←</button>
                <button className="next">→</button>
              </div>
            </div>

            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={20}
              slidesPerView={1.8}
              navigation={{
                nextEl: ".next",
                prevEl: ".prev",
              }}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                0: { slidesPerView: 1 },
                600: { slidesPerView: 2 },
                900: { slidesPerView: 2 },
                1200: { slidesPerView: 2 },
              }}
            >
              {data.map((item, index) => {
                const position =
                  sliderPositions[index] !== undefined
                    ? sliderPositions[index]
                    : 50;

                return (
                  <SwiperSlide key={index}>
                    <div className="card">
                      <div
                        className="image-wrapper"
                        ref={(el) => (sliderRefs.current[index] = el)}
                        onMouseMove={(e) =>
                          e.buttons === 1 && handleSliderMove(e, index)
                        }
                        onMouseDown={(e) => handleSliderMove(e, index)}
                        onTouchMove={(e) => handleSliderMove(e, index)}
                        onTouchStart={(e) => handleSliderMove(e, index)}
                      >
                        <img
                          src={item.after}
                          alt="After treatment"
                          className="after-image"
                        />

                        <div
                          className="before-wrapper"
                          style={{
                            clipPath: `inset(0 ${100 - position}% 0 0)`,
                          }}
                        >
                          <img
                            src={item.before}
                            alt="Before treatment"
                            className="before-image"
                          />
                        </div>

                        <div className="comparison-labels" aria-hidden="true">
                          <span>Before</span>
                          <span>After</span>
                        </div>

                        <div
                          className="slider-line"
                          style={{
                            left: `${position}%`,
                          }}
                        >
                          <div className="slider-icon">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                moveSlider(index, "left");
                              }}
                            >
                              ◀
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                moveSlider(index, "right");
                              }}
                            >
                              ▶
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      </div>

      <div
        class="why_choose_parent bg-img-cover parent"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <div className="why_choose_cont cont">
          <h1>
            Frequently Asked <span className="strongg">Questions</span>
          </h1>
          <div className="wc_left_right">
            <div className="wc_left">
              <div className="accordian">
                {accordianContent?.map((item, index) => (
                  <div className="accordian_item">
                    <div
                      class="accordian_title"
                      onClick={() => setLeftAccordion(index)}
                    >
                      <h1> {item.title} </h1>
                      <div class="count" aria-hidden="true">
                        {leftAccordion === index ? "−" : "+"}
                      </div>
                    </div>
                    <div
                      class={
                        leftAccordion === index
                          ? "accordian_desc active"
                          : "accordian_desc"
                      }
                    >
                      <div class="left">
                        <p>{item.description}</p>
                      </div>
                      {/* <div class="rg_image">
                          <img src={img4} alt="" />
                        </div> */}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* blog and news */}

      <div
        className="blog_parent parent"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div className="overlay bg-img-cover"></div>
        <div className="blog_cont cont">
          <div className="top_bar">
            <h1>The Latest from <span className="strongg">Our Blog</span></h1>
            <Button text="Read More" path="/blogs" />
          </div>

          <div className="blog_cards">
            {blogs.map((blog) => (
              <div className="card" key={blog.id}>
                <div
                  className="image bg-img-cover"
                  style={{ backgroundImage: `url(${blog.image})` }}
                >
                  <p className="date">{blog.date}</p>
                </div>
                <h1 className="blog_heading">{blog.title}</h1>
                <p>{blog.excerpt}</p>
                <Link to={`/blog-details/${blog.id}`} className="arrow">
                  <IoArrowForwardOutline />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* clinic images */}

      <div className="parent clinic_images_parent">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={4.5}
          spaceBetween={30}
          loop={true}
          speed={10000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: {
              slidesPerView: 1.2,
              spaceBetween: 16,
            },

            576: {
              slidesPerView: 2,
              spaceBetween: 20,
            },

            768: {
              slidesPerView: 2.5,
              spaceBetween: 24,
            },

            1200: {
              slidesPerView: 4.5,
              spaceBetween: 30,
            },
          }}
          className="gallery_swiper"
        >
          {clinicImages.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="gallery_card">
                <img src={img} alt="" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default Home;
