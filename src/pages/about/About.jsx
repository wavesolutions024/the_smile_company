import React, { useEffect, useRef, useState } from "react";
import PageTopBanner from "../../comp/page_top/PageTopBanner";
import beforeImg from "../../assets/about_page/before1.webp";
import afterImg from "../../assets/about_page/after1.webp";
import "./About.scss";
import img4 from "../../assets/about_section/img5.webp";
import { TbMicroscope } from "react-icons/tb";
import {
  FaArrowRight,
  FaClock,
  FaUserGraduate,
  FaGlobe,
  FaLaptopMedical,
} from "react-icons/fa6";
import { BiLogoFacebook } from "react-icons/bi";
import { BiLogoLinkedin } from "react-icons/bi";
import { RiTwitterXLine } from "react-icons/ri";
import { Link } from "react-router-dom";
import Button from "../../comp/button/Button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import img from "../../assets/about_page/woman_dr.jpg";
import male_dr from "../../assets/about_page/dr_image_man (2).jpg";
import { Helmet } from "react-helmet";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);
  //   const [openCard, setOpenCard] = useState(1);

  const handleMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = (x / rect.width) * 100;

    if (percent >= 0 && percent <= 100) {
      setPosition(percent);
    }
  };

  const [leftAccordion, setLeftAccordion] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 120,
    });
    AOS.refresh();
  }, []);

  const accordianContent = [
    {
      title: "Is Denza Dental the best dental clinic in Kharadi?",
      description:
        "Denza Dental is a specialist-led, premium dental clinic in Kharadi, Pune, co-founded by Dr. Hemant Suresh Thodsare and Dr. Devika Kalaskar-Thodsare, recognized for its precision, ethics, and patient-first approach to dentistry. ",
    },
    {
      title: "Who are the dentists at Denza Dental?",
      description:
        "Denza Dental is led by Dr. Hemant Thodsare (Prosthodontist & Implantologist, 15+ years' experience) and Dr. Devika Kalaskar-Thodsare (Endodontist & Esthetic Dentist, 10+ years' experience) — both MDS specialists with international clinical experience under the Ministry of Health, Kuwait. ",
    },
    {
      title: "What international experience do Denza Dental's doctors have?",
      description:
        "Both co-founders practiced as licensed dentists under the Ministry of Health, Kuwait, bringing global clinical standards and advanced protocols to their practice in Kharadi, Pune.",
    },
    {
      title: "Is Denza Dental a good choice for dental implants in Kharadi?",
      description:
        "Yes. Dr. Hemant Thodsare's specialization in Prosthodontics and Implantology makes Denza Dental a trusted Best Dental Implant Center in Kharadi for complex implant and full mouth rehabilitation cases.",
    },
    {
      title: "Does Denza Dental offer painless root canal treatment?",
      description:
        "Yes. Dr. Devika Kalaskar-Thodsare, an MDS in Conservative Dentistry and Endodontics, specializes in minimally invasive, precise root canal treatments performed with patient comfort as a priority. ",
    },
    {
      title: "What makes Denza Dental different from other clinics in Kharadi?",
      description:
        "Denza Dental combines specialist-led, MDS-qualified doctors, international clinical exposure, transparent treatment planning, and a calm, refined environment — setting it apart as a leading choice among patients searching for the best dentist in Kharadi. ",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          About Denza Dental Center | MDS Specialist Dentists in Kharadi, Pune
        </title>

        <meta
          name="description"
          content="Meet the MDS specialist dentists behind Denza Dental Center in Kharadi, Pune. Learn about Dr. Hemant Thodsare and Dr. Devika Kalaskar-Thodsare, their expertise, experience and patient-focused approach."
        />

        <meta
          name="keywords"
          content="
          Denza Dental Center,
          Denza Dental,
          Denza Dentistry,
          About Denza Dental Center,
          Denza Dental Center Kharadi,
          Denza Dental Center Pune,
          dental clinic in Kharadi Pune,
          specialist dentist Kharadi,
          MDS dentist Kharadi Pune,
          MDS dental specialists Pune,
          specialist-led dental clinic Pune,
          Dr Hemant Thodsare,
          Dr Hemant Suresh Thodsare,
          Dr Hemant Thodsare dentist,
          Dr Hemant Thodsare Kharadi,
          Dr Hemant Thodsare prosthodontist,
          Dr Hemant Thodsare implantologist,
          prosthodontist Kharadi Pune,
          implantologist Kharadi Pune,
          dental implant specialist Kharadi,
          cosmetic dentist Kharadi Pune,
          smile makeover specialist Pune,
          full mouth rehabilitation specialist Pune,
          Dr Devika Kalaskar Thodsare,
          Dr Devika Kalaskar-Thodsare,
          Dr Devika Thodsare dentist,
          Dr Devika Thodsare Kharadi,
          Dr Devika Kalaskar endodontist,
          endodontist Kharadi Pune,
          root canal specialist Kharadi,
          esthetic dentist Pune,
          conservative dentist Pune,
          root canal dentist Kharadi,
          MDS endodontist Pune,
          international dental experience Pune,
          international experienced dentist Pune,
          dental specialists in Kharadi,
          dental specialists in Pune,
          Kharadi's Preferred Clinic for Smile Transformations,
        "
        />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />

        <meta name="author" content="Denza Dental Center" />

        <meta name="language" content="English" />

        <link rel="canonical" href="https://denzadental.com/about-us" />

        {/* =========================
          LOCAL / GEO SEO
      ========================== */}

        <meta name="geo.region" content="IN-MH" />

        <meta name="geo.placename" content="Kharadi, Pune, Maharashtra" />

        <meta name="geo.position" content="18.5515;73.9430" />

        <meta name="ICBM" content="18.5515, 73.9430" />

        {/* =========================
          OPEN GRAPH
      ========================== */}

        <meta property="og:type" content="website" />

        <meta property="og:site_name" content="Denza Dental Center" />

        <meta
          property="og:title"
          content="About Denza Dental Center | MDS Specialist Dentists in Kharadi, Pune"
        />

        <meta
          property="og:description"
          content="Meet Dr. Hemant Thodsare and Dr. Devika Kalaskar-Thodsare, MDS specialist dentists at Denza Dental Center in Kharadi, Pune, and learn about their expertise and patient-focused approach."
        />

        <meta property="og:url" content="https://denzadental.com/about-us" />

        <meta
          property="og:image"
          content="https://denzadental.com/og-image.jpg"
        />

        <meta
          property="og:image:alt"
          content="Denza Dental Center - MDS Specialist Dentists in Kharadi, Pune"
        />

        <meta property="og:locale" content="en_IN" />
      </Helmet>

      <PageTopBanner
        title="About Us"
        breadcrumbTitle="About Us"
        subtitle="Precision. Ethics. Comfort. Dentistry designed around you."
      />

      <div className="parent about_dr_parent">
        <div className="cont about_dr_cont">
          <div className="right-section" data-aos="fade-up" data-aos-delay="100">
            <div className="image-frame">
              <img src={afterImg} alt="Dr. Nashid" className="doctor-img" />
            </div>
          </div>

          <div className="left-section" data-aos="fade-up" data-aos-delay="200">
            <h1>About Denza Dental</h1>
            <p>
              <b style={{ color: "var(--accent)" }}>Denza Dental</b> is a
              premium dental clinic located in Kharadi, Pune, offering a refined
              approach to modern dentistry. Built on the principles of
              precision, ethics, and patient comfort, our clinic is designed to
              deliver a seamless and stress-free dental experience.
            </p>
            <p>
              We combine clinical expertise with a calm and thoughtfully
              designed environment, ensuring that every patient feels at ease
              from the moment they walk in.{" "}
            </p>
            {/* <h3>About Skills</h3>
            <div className="skills-grid">
              {[
                "Root Canal Therapy",
                "Endodontic Surgery",
                "Cracked Tooth Treatment",
                "Dental Examinations",
                "X-Rays and Imaging",
                "Oral Cancer Screenings",
              ].map((skill) => (
                <div key={skill} className="skill-item">
                  <span>✔</span> {skill}
                </div>
              ))}
            </div> */}
            <div className="bottom-row">
              <Button />
            </div>
          </div>
        </div>
      </div>

      {/* doctors */}

      <div className="parent doctors_parents">
        <h1
          data-aos="fade-up"
          style={{
            textAlign: "center",
            marginBottom: "50px",
            color: "var(--accent)",
            fontSize: "40px",
            fontWeight: "900",
          }}
        >
          Meet Our Specialists
        </h1>

        <div className="cont doctors_cont">
          <div
            className="left_doctors_parents bg-img-cover"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {/* <div src={male_dr} alt="Dr. Hemant Suresh Thodsare" /> */}
            <p className="doctor_name_title_img">
              "
              <span style={{ fontWeight: "800", color: "var(--accent)" }}>
                Dr. Hemant
              </span>{" "}
              is trusted as one of the Best Dentists in Kharadi for dental
              implants and smile makeovers, and leads Denza Dental's reputation
              as a Best Dental Implant Center in Kharadi."
            </p>
          </div>
          <div
            className="right_doctors_parents"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <h2
              style={{
                color: "var(--accent)",
                fontSize: "32px",
                fontWeight: "600",
              }}
            >
              Dr. Hemant Suresh Thodsare
            </h2>
            <span className="doctor_name_title">
              Co-founder | Prosthodontist & Implantologist
            </span>
            <p>
              <b style={{ color: "var(--accent)" }}>Dr. Hemant</b> is an
              <b style={{ color: "var(--accent)" }}>
                Internationally Experienced Prosthodontist
              </b>
              and
              <b style={{ color: "var(--accent)" }}> "Cosmetic Specialist"</b>,
              specializing in minimally invasive cosmetic dentistry, smile
              makeovers, dental implants, and complex full mouth rehabilitation.
              With over{" "}
              <strong style={{ color: "var(--accent)" }}>
                15 years of clinical expertise
              </strong>
              , he is known for delivering precise, functionally sound, and
              aesthetically refined outcomes. He holds an MDS in{" "}
              <b style={{ color: "var(--accent)" }}>"Prosthodontics"</b> and{" "}
              <b style={{ color: "var(--accent)" }}>"Implantology" </b>
              and brings advanced expertise in Crown & Bridge and comprehensive
              restorative dentistry. He also has valuable{" "}
              <b style={{ color: "var(--accent)" }}>
                International Clinical Experience
              </b>{" "}
              as a licensed dentist under the Ministry of Health,
              <b style={{ color: "var(--accent)" }}>Kuwait</b>.
            </p>
            <ul style={{ paddingLeft: "18px" }}>
              <li>15+ Years Experience</li>
              <li>MDS – Prosthodontics, Crown & Bridge and Implantology</li>
              <li>Cosmetic Dentistry & Smile Makeover Specialist</li>
              <li>Full Mouth Rehabilitation Expert</li>
              <li>Ex-Assistant Professor</li>
              <li>Licensed Dentist – Ministry of Health, Kuwait</li>
              <li>Member of Indian Prosthodontic Society</li>
            </ul>
          </div>
        </div>

        {/* trust strip */}
        <div className="trust_strip_parent parent">
          <div className="trust_strip_cont cont">
            <div className="trust_strip_item" data-aos="fade-up" data-aos-delay="100">
              <div className="trust_icon">
                <FaClock />
              </div>
              <div>
                <h3>15+ Years Experience</h3>
              </div>
            </div>

            <div className="trust_strip_item" data-aos="fade-up" data-aos-delay="200">
              <div className="trust_icon">
                <FaUserGraduate />
              </div>
              <div>
                <h3>MDS Specialists</h3>
              </div>
            </div>

            <div className="trust_strip_item" data-aos="fade-up" data-aos-delay="300">
              <div className="trust_icon">
                <FaGlobe />
              </div>
              <div>
                <h3>Global Exposure</h3>
              </div>
            </div>

            <div className="trust_strip_item" data-aos="fade-up" data-aos-delay="400">
              <div className="trust_icon">
                <FaLaptopMedical />
              </div>
              <div>
                <h3>Advanced Technology</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="parent  doctors_parents_lady">
        <div className="cont doctors_cont_lady">
          <div
            className="right_doctors_parents"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h2>Dr. Devika Kalaskar - Thodsare</h2>
            <span className="doctor_name_title">
              Co-founder | Endodontist & Esthetic Dentist
            </span>
            <p>
              <b style={{ color: "var(--accent)" }}>Dr. Devika</b> is an{" "}
              <b style={{ color: "var(--accent)" }}>
                Internatioionally Experienced Endodontist{" "}
              </b>{" "}
              and
              <b style={{ color: "var(--accent)" }}> Esthetic Dentist</b> ,
              known for her precision and calm, reassuring approach to care. She
              specializes in minimally invasive dentistry, root canal
              treatments, and aesthetic smile enhancement procedures. She
              completed her BDS from Sinhgad Dental College, Pune, and her MDS
              in{" "}
              <b style={{ color: "var(--accent)" }}>Conservative Dentistry</b>{" "}
              and <b style={{ color: "var(--accent)" }}>Endodontics</b> from
              Government Dental College, one of India’s premier institutions. A
              former Assistant Professor, she combines academic excellence with
              strong clinical expertise. She also brings valuable{" "}
              <b style={{ color: "var(--accent)" }}>
                International Clinical Experience
              </b>{" "}
              from <b style={{ color: "var(--accent)" }}>Kuwait</b>, along with
              active participation in conferences, workshops, and research, with
              multiple publications in national and international journals. She
              is a member of the Indian Association of Conservative Dentistry
              and Endodontics (IACDE) and has received several academic
              recognitions.
            </p>
            <ul style={{ paddingLeft: "18px" }}>
              <li>
                International Experience – Licensed Endodontist with Ministry of
                Health, Kuwait
              </li>
              <li>10+ Years Experience</li>
              <li>MDS – Conservative Dentistry & Endodontics</li>
              <li>Ex-Assistant Professor</li>

              <li>Member of IACDE </li>
            </ul>
          </div>

          <div
            className="left_doctors_parents bg-img-cover"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <p className="doctor_name_title_img">
              "
              <span style={{ fontWeight: "800", color: "var(--accent)" }}>
                Dr. Devika
              </span>{" "}
              is recognized as one of the Best Cosmetic Dentists in Kharadi for
              painless root canals and smile enhancement, reinforcing Denza
              Dental's position as a Best Smile Makeover Clinic in Kharadi."
            </p>
          </div>
        </div>
        {/* trust strip */}
        <div className="trust_strip_parent parent">
          <div className="trust_strip_cont cont">
            <div
              className="trust_strip_item"
              data-aos="fade-up"
              data-aos-delay="100"
              style={{ background: "var(--white)" }}
            >
              <div className="trust_icon">
                <FaClock />
              </div>
              <div>
                <h3>10+ Years Experience</h3>
              </div>
            </div>

            <div
              className="trust_strip_item"
              data-aos="fade-up"
              data-aos-delay="200"
              style={{ background: "var(--white)" }}
            >
              <div className="trust_icon">
                <FaUserGraduate />
              </div>
              <div>
                <h3>MDS Specialists</h3>
              </div>
            </div>

            <div
              className="trust_strip_item"
              data-aos="fade-up"
              data-aos-delay="300"
              style={{ background: "var(--white)" }}
            >
              <div className="trust_icon">
                <FaGlobe />
              </div>
              <div>
                <h3>Global Exposure</h3>
              </div>
            </div>

            <div
              className="trust_strip_item"
              data-aos="fade-up"
              data-aos-delay="400"
              style={{ background: "var(--white)" }}
            >
              <div className="trust_icon">
                <FaLaptopMedical />
              </div>
              <div>
                <h3>Advanced Technology</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3rd doctor */}

      <div className="parent  doctors_parents_lady_dr">
        <div className="cont doctors_cont_lady_dr">
          <div
            className="right_doctors_parents"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h2>Dr. Lucy Bhola</h2>
            <span className="doctor_name_title">
              MDS – Periodontist and Oral Implantologist
            </span>
            <p>
              <span style={{ fontWeight: "800", color: "var(--accent)" }}>
                Dr. Lucy Bhola
              </span>{" "}
              is a dental professional with over 9 years of clinical experience,
              specializing in periodontics and periodontal surgical procedures.
              She has extensive clinical experience in scaling and root planing,
              crown lengthening, periodontal flap surgeries, and mucogingival
              surgeries. She completed her BDS from Awadh Dental College and
              Hospital, Jamshedpur, and her MDS in Periodontics from Kalinga
              Institute of Dental Sciences, KIIT University, Bhubaneswar. She
              has been an active member of the Indian Society of Periodontology.
              To further enhance her clinical expertise, she has attended
              workshops on lasers in periodontics, basic implantology, and
              microsurgical soft-tissue augmentation around natural teeth and
              dental implants. She has also contributed to dental research, with
              eight publications in national and international journals. Her
              professional approach focuses on evidence-based periodontal care,
              gum health, and the management of periodontal conditions to
              support long-term oral health.
            </p>
            {/* <ul style={{ paddingLeft: "18px" }}>
              <li>
                International Experience – Licensed Endodontist with Ministry of
                Health, Kuwait
              </li>
              <li>10+ Years Experience</li>
              <li>MDS – Conservative Dentistry & Endodontics</li>
              <li>Ex-Assistant Professor</li>

              <li>Member of IACDE </li>
            </ul> */}
          </div>

          <div
            className="left_doctors_parents bg-img-cover"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {/* <p className="doctor_name_title_img">
              "
              <span style={{ fontWeight: "800", color: "var(--accent)" }}>
                Dr. Devika
              </span>{" "}
              is recognized as one of the Best Cosmetic Dentists in Kharadi for
              painless root canals and smile enhancement, reinforcing Denza
              Dental's position as a Best Smile Makeover Clinic in Kharadi."
            </p> */}
          </div>
        </div>
        {/* trust strip */}
        <div className="trust_strip_parent parent">
          <div className="trust_strip_cont cont">
            <div
              className="trust_strip_item"
              data-aos="fade-up"
              data-aos-delay="100"
              style={{ background: "var(--background)" }}
            >
              <div className="trust_icon">
                <FaClock />
              </div>
              <div>
                <h3>9+ Years Clinical Experience</h3>
              </div>
            </div>

            <div
              className="trust_strip_item"
              data-aos="fade-up"
              data-aos-delay="200"
              style={{ background: "var(--background)" }}
            >
              <div className="trust_icon">
                <FaUserGraduate />
              </div>
              <div>
                <h3>MDS Periodontist</h3>
              </div>
            </div>

            <div
              className="trust_strip_item"
              data-aos="fade-up"
              data-aos-delay="300"
              style={{ background: "var(--background)" }}
            >
              <div className="trust_icon">
                <TbMicroscope />
              </div>
              <div>
                <h3>Advanced Periodontal Care</h3>
              </div>
            </div>

            <div
              className="trust_strip_item"
              data-aos="fade-up"
              data-aos-delay="400"
              style={{ background: "var(--background)" }}
            >
              <div className="trust_icon">
                <FaLaptopMedical />
              </div>
              <div>
                <h3>8 Research Publications</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="parent founder_note_parent">

        <div className="about_overlay"></div>
        <div className="cont founder_note_cont">
          <div
            className="founder_left_section"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h1>A Note from Our <span className="strongg">Specialists</span></h1>
            <p>
              Denza Dental is a premium dental clinic located in Kharadi, Pune,
              dedicated to delivering precise, ethical, and patient-centered
              dental care in a calm and refined environment.
            </p>

            <p>
              We are a specialist-led dental practice, led by MDS specialists
              with global clinical exposure, focused on delivering high-quality,
              evidence-based care in a calm and refined environment. This global
              perspective allows us to integrate contemporary techniques, modern
              protocols, and a higher standard of clinical precision into
              everyday dentistry.{" "}
            </p>

            <p>
              Every treatment is approached with careful diagnosis, detailed
              planning, and a commitment to long-term results. From routine care
              to complex procedures, our goal is to ensure that each patient
              receives dentistry that is transparent, comfortable, and tailored
              to their individual needs.
            </p>

            <p>
              We offer comprehensive dental treatments including root canal
              therapy, cosmetic dentistry, smile designing, restorative
              procedures, and preventive dental care. Each treatment is carried
              out using modern technology and high standards of sterilization,
              ensuring safety, accuracy, and comfort.{" "}
            </p>

            <p>
              At Denza Dental, it’s not just about treating teeth—it’s about
              delivering care that feels considered, confident, and truly
              patient-focused in a stress-free environment.{" "}
            </p>

            <div className="bottom-row">
              <Button style={{ width: "fit-content" }} />
            </div>
          </div>

          <div
            className="founder_right_section"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="image-frame">
              <img src={afterImg} alt="Dr. Nashid" className="doctor-img" />
            </div>
          </div>
        </div>
      </div>

      {/* vission mission */}

      {/* <div className="vision_parent parent">
        <div className="vission_cont cont">
          <h2>Our Vision & Mission</h2>
          <p className="subtitle">
            It is a long established fact that a reader will be distraacted by
            the readable content of a page when looking at its layout. Lorem
            ipsum dolor sit amet consectetur adipisicing elit. Rem itaque optio
            consequatur unde tempore! Doloribus!
          </p>

          <div class="vission_mission_card">
            <div className="v_m_left">
              <h3> Our Vision </h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum
                doloribus iusto expedita, omnis qui architecto illo quasi
                facilis? Aliquam, laudantium cumque! Reprehenderit beatae ipsa
                adipisci possimus explicabo. In iure recusandae provident rem at
                debitis eligendi corporis incidunt alias temporibus enim
                veritatis eius consequatur blanditiis, non voluptate dicta amet
                laboriosam rerum?
              </p>
            </div>
            <div className="v_m_right">
              <h3>Our Mission</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum
                doloribus iusto expedita, omnis qui architecto illo quasi
                facilis? Aliquam, laudantium cumque! Reprehenderit beatae ipsa
                adipisci possimus explicabo. In iure recusandae provident rem at
                debitis eligendi corporis incidunt alias temporibus enim
                veritatis eius consequatur blanditiis, non voluptate dicta amet
                laboriosam rerum?
              </p>
            </div>
          </div>
        </div>
      </div> */}

      {/* <div className="parent about_dr_parent">
        <div className="cont about_dr_cont">
          <div className="right-section">
            <div className="image-frame">
              <img src={afterImg} alt="Dr. Nashid" className="doctor-img" />
            </div>
          </div>

          <div className="left-section">
            <h1>
              At Denza Dental, dentistry is approached with intention and
              precision.
            </h1>
            <ul>
              <li>Thorough diagnosis before treatment</li>
              <li>Personalized and transparent treatment plans</li>
              <li>Focus on patient comfort and clarity </li>
              <li>Emphasis on long-term, reliable outcomes </li>
            </ul>
            <p>
              <b>
                We believe that quality dentistry is not rushed—it is carefully
                designed.
              </b>
            </p>
          </div>
        </div>
      </div> */}

      <div className="parent highlight_parent">
        <div className="cont highlight_cont">
          <h2 data-aos="fade-up">
            At <span className="strongg">Denza Dental</span>, the experience
            goes beyond treatment.
          </h2>

          <p data-aos="fade-up" data-aos-delay="100">
            Every detail—from consultation to completion—is designed to make
            patients feel comfortable, informed, and confident in their care.
          </p>
        </div>
      </div>

      {/* before-after */}

      <div className="parent before_after_parent">
        <div className="cont before_after_cont">
          <h2 data-aos="fade-up">
            Real People <span className="strongg">Real Results</span>.
          </h2>
          <p></p>
          <div
            className="beforeAfter"
            data-aos="fade-up"
            data-aos-delay="100"
            ref={containerRef}
            onMouseMove={(e) => e.buttons === 1 && handleMove(e)}
            onMouseDown={handleMove}
          >
            <img src={afterImg} />

            <div className="afterWrapper" style={{ width: `${position}%` }}>
              <img src={beforeImg} className="beforeImage" />
            </div>

            <div className="sliderLine" style={{ left: `${position}%` }}>
              <div className="sliderButton">
                <span>◀</span>
                <span>▶</span>
              </div>
            </div>

            <div className="label after">AFTER</div>
            <div className="label before">BEFORE</div>
          </div>
        </div>
      </div>

      {/* faq */}

      <div class="why_choose_parent bg-img-cover parent">
        <div class="why_choose_cont cont">
          <h1 data-aos="fade-up">
            Frequently Asked <span className="strongg">Questions</span>
          </h1>
          <div className="wc_left_right">
            <div class="wc_left">
              <div class="accordian">
                {accordianContent?.map((item, index) => (
                  <div
                    class="accordian_item"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <div
                      class="accordian_title"
                      onClick={() => setLeftAccordion(index)}
                    >
                      <h1 className="why_chose"> {item.title} </h1>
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
                        <div class="rg_image">
                          <img src={img4} alt="" />
                        </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
