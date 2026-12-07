import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./DentalTourism.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import img from "../../assets/about_page/woman_dr.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import clnic_img from "../../assets/dental_tourism_img1.jpeg";
import serviceHero from "../../assets/service_hero.png";
import { Helmet } from "react-helmet";
import slide_img1 from "../../assets/home/slider_img/slider_img1.jpg";
import slide_img2 from "../../assets/home/slider_img/slider_img2.jpeg";
import slide_img3 from "../../assets/home/slider_img/slider_img3.jpeg";
import slide_img4 from "../../assets/home/slider_img/slider_img4.jpeg";
import slide_img5 from "../../assets/home/slider_img/slider_img5.jpeg";
import slide_img6 from "../../assets/home/slider_img/slider_img6.jpeg";
import slide_img7 from "../../assets/home/slider_img/slider_img7.jpeg";
import slide_img8 from "../../assets/home/slider_img/slider_img8.jpeg";
import slide_img9 from "../../assets/home/slider_img/slider_img9.jpeg";
import PageTopBanner from "../../comp/page_top/PageTopBanner";
import advancedTechnologyImage from "../../assets/why_choose_home/adv_tech.png";
import globalExperienceImage from "../../assets/why_choose_home/inter_exp.jpg";
import localExpertiseImage from "../../assets/why_choose_home/kharadi_last_point.jpg";
import patientComfortImage from "../../assets/why_choose_home/patient_comfort.JPG";
import hygieneImage from "../../assets/why_choose_home/safe_n_hygeine.png";
import transparentCareImage from "../../assets/why_choose_home/transperent_n_ethical_care.jpg";
import implantImage from "../../assets/service/service4.webp";
import smileMakeoverImage from "../../assets/home/smile_img.webp";
import veneersImage from "../../assets/home/img_smile.jpeg";
import laserImage from "../../assets/service/seervice2.webp";

const DentalTourism = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: false,
      offset: 120,
    });
    AOS.refresh();
  }, []);

  const services = [
    {
      title: "Internationally Experienced Dental Specialists",
      description:
        "Our internationally trained dental specialists combine global expertise with advanced clinical techniques to deliver precise, world-class care tailored to every smile.",
      image: globalExperienceImage,
    },
    {
      title: "Advanced Technology",
      description:
        "We use cutting-edge dental technology and modern equipment to provide accurate diagnoses, minimally invasive treatments, and faster recovery.",
      image: advancedTechnologyImage,
    },
    {
      title: "Patient Comfort",
      description:
        "Your comfort comes first. Our gentle approach and welcoming environment ensure every visit is relaxing, pain-free, and stress-free.",
      image: patientComfortImage,
    },
    {
      title: "Safe & Hygienic",
      description:
        "We follow strict international sterilization and infection control protocols, ensuring a clean, safe, and hygienic environment for every patient.",
      image: hygieneImage,
    },
    {
      title: "Transparent & Ethical Care",
      description:
        "We believe great dental care starts with trust. We explain every treatment clearly, answer your questions, and recommend only what's truly best for your smile.",
      image: transparentCareImage,
    },
    {
      title: "International Patient Support",
      description:
        "From online consultation and treatment planning to travel guidance and follow-up, our team helps international patients plan care with confidence.",
      image: localExpertiseImage,
    },
  ];

  const faqs = [
    {
      question: "Is dental treatment in India safe?",
      answer:
        "Yes, Denza Dental follows strict international sterilization and safety protocols.",
    },
    {
      question: "How much can I save with dental tourism? ",
      answer:
        "You can save up to 60–80% compared to countries like the USA, UK, or Australia. ",
    },
    {
      question: "How long do I need to stay in Pune?",
      answer:
        "It depends on the treatment—simple procedures may take a few days, while complex treatments may require multiple visits.",
    },
    {
      question: "Do you assist with travel arrangements?",
      answer:
        "Yes, we provide guidance for travel, stay, and local assistance. ",
    },
    {
      question: "Is follow-up possible after I return home?",
      answer: "Yes, we offer virtual consultations and follow-up care.",
    },
    {
      question: "Why choose Denza Dental for dental tourism in Pune?",
      answer:
        "Denza Dental combines internationally experienced specialists, advanced technology, and transparent pricing to offer overseas patients a seamless dental tourism experience — recognized as the Best Dental Clinic in Kharadi, Pune. ",
    },
    {
      question:
        "Is Denza Dental the best dental clinic in Kharadi for international patients? ",
      answer:
        "Yes. With doctors who have practiced under the Ministry of Health, Kuwait, and a dedicated dental tourism patient journey, Denza Dental is a trusted choice for international patients visiting Kharadi, Pune.  ",
    },
    {
      question:
        "What makes Denza Dental a Best Dental Implant Center in Kharadi? ",
      answer:
        "Denza Dental's Prosthodontics and Implantology specialization, combined with advanced technology like CBCT and Intra-Oral Scanning, makes it a leading Best Dental Implant Center in Kharadi for both local and international patients. ",
    },
    {
      question: "Is Denza Dental a Best International Smile Makeover Center? ",
      answer:
        "Yes. Denza Dental's cosmetic and full mouth rehabilitation expertise, paired with global clinical standards, positions it as a Best International Smile Makeover Center for patients seeking a complete smile transformation in Pune. ",
    },
  ];

    const clinicImages = [slide_img1, slide_img2, slide_img3, slide_img4, slide_img5, slide_img6, slide_img7, slide_img8, slide_img9];
  

  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(index);
  };


  const specialtyCards = [
    { label: "Dental Implants", image: implantImage },
    { label: "Smile Makeover", image: smileMakeoverImage },
    { label: "Veneers & Laminates", image: veneersImage },
    { label: "Laser Dentistry", image: laserImage },
  ];

  function Submit(e) {
    e.preventDefault();

    setIsSubmitting(true); // Set submitting state to true

    const formEle = document.querySelector("form");
    const formDatab = new FormData(formEle);
    const getDate = new Date();

    const date = getDate.toDateString();

    formDatab.append("Date", date);
    formDatab.append("type", "DentalTourism");

    fetch(
      "https://script.google.com/macros/s/AKfycbyR-drlnKnz_7saPjdbKKL430xYpDcrTohd_jKzUjtoiUE8wWywUG4a-dQrqgEbvSDL/exec",
      {
        method: "POST",
        body: formDatab,
      },
    )
      .then((res) => res.text())
      .then((data) => {
        setIsSubmitting(false); // Reset submitting state
        alert("Form submitted successfully!");
        formEle.reset(); // Reset the form
      })
      .catch((error) => {
        console.error("Error:", error);
        setIsSubmitting(false); // Reset submitting state even on error
        alert("Something went wrong. Please try again.");
      });
  }

  return (
    <>
      <Helmet>
        <title>Dental Tourism in Pune, India | Denza Dental Center</title>

        <meta
          name="description"
          content="Explore dental tourism at Denza Dental Center in Kharadi, Pune, India. Specialist-led dental care, dental implants, smile makeovers, root canal treatment, full mouth rehabilitation and advanced dental technology for patients seeking treatment in India."
        />

        <meta
          name="keywords"
          content="
          dental tourism India,
          dental tourism Pune,
          dental tourism in Pune,
          dental tourism clinic Pune,
          dental tourism Kharadi,
          dental treatment in India,
          dental treatment Pune India,
          international dental clinic Pune,
          international dentist Pune,
          international dental care Pune,
          international patients dental treatment India,
          dentist for international patients Pune,
          dental clinic for international patients Pune,
          dental implants India,
          dental implants Pune,
          dental implants Kharadi Pune,
          smile makeover India,
          smile makeover Pune,
          smile makeover Kharadi,
          cosmetic dentistry India,
          cosmetic dentistry Pune,
          root canal treatment Pune,
          root canal treatment India,
          full mouth rehabilitation Pune,
          full mouth rehabilitation India,
          prosthodontist Pune,
          implantologist Pune,
          endodontist Pune,
          specialist dentist Pune,
          MDS dentist Pune,
          MDS dental specialists Pune,
          Denza Dental Center,
          Denza Dental,
          Denza Dentistry,
          Denza Dental Center Pune,
          Denza Dental Center Kharadi,
          Denza Dental Kharadi,
          dental clinic Kharadi Pune,
          dentist Kharadi Pune,
          dental clinic near Marvel Enigma Kharadi,
          advanced dental clinic Pune,
          advanced dental technology Pune
        "
        />

        <link rel="canonical" href="https://denzadental.com/dental-tourism" />

        <meta name="geo.region" content="IN-MH" />

        <meta
          name="geo.placename"
          content="Kharadi, Pune, Maharashtra, India"
        />

        <meta name="geo.position" content="18.5515;73.9430" />

        <meta name="ICBM" content="18.5515, 73.9430" />

        <meta property="og:type" content="website" />

        <meta property="og:site_name" content="Denza Dental Center" />

        <meta
          property="og:title"
          content="Dental Tourism in Pune, India | Denza Dental Center"
        />

        <meta
          property="og:description"
          content="Specialist-led dental care in Kharadi, Pune, India for patients seeking dental treatment in India, including dental implants, smile makeovers, root canal treatment and full mouth rehabilitation."
        />

        <meta
          property="og:url"
          content="https://denzadental.com/dental-tourism"
        />

        <meta
          property="og:image"
          content="https://denzadental.com/og-image.jpg"
        />

        <meta
          property="og:image:alt"
          content="Denza Dental Center - Dental Tourism in Pune, India"
        />

        <meta property="og:locale" content="en_IN" />
      </Helmet>


      <PageTopBanner
        title="World-Class Dental Tourism in Pune"
        breadcrumbTitle="Dental Tourism"
        subtitle="Specialist-led dental care in Pune, with thoughtful support for international patients."
      />

      <div className="parent denatl_tourism_about">
        <div className="cont denatl_tourism_about_cont" data-aos="fade-up">
          <div className="left_denatl_tourism" >
            <img
              src={img}
              alt="Denza Dental specialist welcoming patients in Pune"
            />
          </div>
          <div className="right_denatl_tourism" >
            <h2>
              International Standards. Indian Hospitality. Exceptional Smiles.
            </h2>
            <p>
              Denza Dental Center welcomes patients travelling to Pune for
              specialist-led dental care. Our team helps coordinate online
              consultations, treatment planning, travel guidance, and follow-up
              to make each step clear before you arrive.
            </p>
            <ul className="tourism-highlights">
              <li>Consult with our team before travelling</li>
              <li>Plan treatment with experienced specialists</li>
              <li>Get guidance for your visit and follow-up</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="parent dental_tourish_quote_parent">
        <div className="cont dental_tourish_quote_cont" data-aos="fade-up">
          <h3>"Recognized as the Best Dental Clinic in Kharadi, Pune"</h3>
          <p>
            International Smile Makeovers and Dental Implants — trusted by
            patients travelling from across the globe for world-class,
            affordable dental care.
          </p>
        </div>
      </div>

      {/* form */}

      <section className="form_landscape_parent">
        <div className="cont form_landscape_cont">
          <div className="treatment_form_card" data-aos="fade-up">
            <div className="form_header_group">
              <span className="tourism-eyebrow">Start with a conversation</span>
              <h3 className="form_heading">
                Get Your Personalized Treatment Plan
              </h3>
              <p className="form_sub">
                Fill in your details and our team will get in touch with you
                within 24 hours.
              </p>
            </div>

            <form className="treatment_form" onSubmit={Submit}>
              <div className="form_section">
                <div className="section_header">
                  <div className="section_number">1</div>
                  <div>
                    <h4>Personal Details</h4>
                    <p>Enter your name, country and contact details.</p>
                  </div>
                </div>
                <div className="section_fields two_col">
                  <label className="field">
                    <span>Full Name</span>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                    />
                  </label>
                  <label className="field">
                    <span>Country</span>
                    <input
                      autoComplete="country-name"
                      name="country"
                      placeholder="Enter your country"
                      required
                      type="text"
                    />
                  </label>
                  <label className="field">
                    <span>Phone / WhatsApp Number</span>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter your number"
                      required
                    />
                  </label>
                  <label className="field">
                    <span>Email Address</span>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                    />
                  </label>
                </div>
              </div>

              <div className="form_section">
                <div className="section_header">
                  <div className="section_number">2</div>
                  <div>
                    <h4>Dental Information</h4>
                    <p>
                      Choose a concern and tell us a little more about it.
                    </p>
                  </div>
                </div>
                <div className="section_fields two_col">
                  <label className="field">
                    <span>Dental Concern</span>
                    <select name="dentalConcern">
                      <option>Select Dental Concern</option>
                      <option>Dental Implants</option>
                      <option>Full Mouth Rehabilitation</option>
                      <option>Smile Makeover</option>
                      <option>Dentures</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Brief Description</span>
                    <textarea
                      name="description"
                      placeholder="Describe your dental issue"
                    ></textarea>
                  </label>
                </div>
              </div>

              <div className="form_section">
                <div className="section_header">
                  <div className="section_number">3</div>
                  <div>
                    <h4>Travel Plans</h4>
                    <p>Share your preferred timeline and stay duration.</p>
                  </div>
                </div>
                <div className="section_fields two_col">
                  <label className="field">
                    <span>Preferred Travel Timeline</span>
                    <select name="timeline">
                      <option>Select timeline</option>
                      <option>Within 7 days</option>
                      <option>Within 2 weeks</option>
                      <option>Within 1 month</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Duration of Stay</span>
                    <input
                      type="text"
                      name="stayDuration"
                      placeholder="e.g. 7 days, 10 days"
                    />
                  </label>
                </div>
              </div>

              <div className="form_section">
                <div className="section_header">
                  <div className="section_number">4</div>
                  <div>
                    <h4>Preferred Contact Method</h4>
                    <p>Choose how you'd like us to contact you.</p>
                  </div>
                </div>
                <div className="contact_options">
                  <label className="radio_card">
                    <input
                      type="checkbox"
                      value="WhatsApp"
                      name="contact"
                      defaultChecked
                    />
                    WhatsApp
                  </label>
                  <label className="radio_card">
                    <input type="checkbox" value="Call" name="contact" /> Call
                  </label>
                  <label className="radio_card">
                    <input type="checkbox" value="Email" name="contact" /> Email
                  </label>
                </div>
              </div>

              <div className="form_footer">
                <button
                  type="submit"
                  className="form_submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Sending your request..."
                    : "Get My Treatment Plan & Cost Estimate"}
                </button>
                <p className="privacy_note">
                  Your information is secure and will not be shared.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section
        className="tourism-why-choose parent"
        aria-labelledby="tourism-why-choose-heading"
      >
        <div className="tourism-why-choose__container cont">
          <div className="tourism-why-choose__header" data-aos="fade-up">
            <h2 id="tourism-why-choose-heading">
              Global expertise, care that feels personal
            </h2>
            <p>
              From your first online consultation to follow-up after treatment,
              our team keeps your dental journey clear, considered, and
              comfortable.
            </p>
          </div>

          <div className="tourism-why-choose__grid">
            {services.map((service, index) => (
              <article
                className="tourism-why-choose__card"
                key={service.title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <img src={service.image} alt="" aria-hidden="true" />
                <div
                  className="tourism-why-choose__overlay"
                  aria-hidden="true"
                />
                <div className="tourism-why-choose__content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="parent dental_tourish_quote_parent">
        <div className="cont dental_tourish_quote_cont" data-aos="fade-up">
          <h3>"Kharadi's Most Trusted Clinic for International Patients"</h3>
          <p>
            <b>Denza Dental</b> is recognized as the <b>Best Dental Clinic</b>{" "}
            in Kharadi for international patients — offering the comfort of a{" "}
            <b>Best Dental Implant Center</b> in Kharadi alongside dedicated
            travel support, so overseas patients can plan treatment with total
            confidence.
          </p>
        </div>
      </div>

      {/* steps */}

      <section className="steps_parent parent">
        <div className="dentaltourism_overlay bg-img-cover"></div>

        <div className="cont steps_cont cont">
          <div className="tourism-section-heading" data-aos="fade-up">
            
            <h2>Patient Journey</h2>
            <p>
              We help you understand each stage before you travel, so you can
              plan your care with confidence.
            </p>
          </div>
          <div className="steps_row">
            <div className="step" data-aos="fade-up" data-aos-delay="100">
              <div className="step_circle">1</div>
              <h4 className="step_title">Online Consultation</h4>
              <p className="step_desc">Share reports & get expert advice </p>
            </div>

            <div className="step" data-aos="fade-up" data-aos-delay="200">
              <div className="step_circle">2</div>
              <h4 className="step_title">Treatment Plan</h4>
              <p className="step_desc">Transparent cost & planning</p>
            </div>

            <div className="step" data-aos="fade-up" data-aos-delay="300">
              <div className="step_circle">3</div>
              <h4 className="step_title">Arrival & Welcome</h4>
              <p className="step_desc">
                Our team assists with orientation, accommodation recommendations
                and appointment schedule.
              </p>
            </div>

            <div className="step" data-aos="fade-up" data-aos-delay="400">
              <div className="step_circle">4</div>
              <h4 className="step_title">Treatment</h4>
              <p className="step_desc">Advanced care in Pune </p>
            </div>

            <div className="step" data-aos="fade-up" data-aos-delay="500">
              <div className="step_circle">5</div>
              <h4 className="step_title">Follow-up</h4>
              <p className="step_desc">Ongoing support after return</p>
            </div>
          </div>
        </div>
      </section>

      {/* card section */}

      <section className="specialty_cards_section">
        <div className="cont specialty_cards_cont">
          <div className="tourism-section-heading" data-aos="fade-up">
            <span className="tourism-eyebrow">
              Care tailored to your needs
            </span>
            <h2>Explore Our Treatments</h2>
            <p>
              From smile improvements to advanced restorative care, our
              specialists will help you explore the right options.
            </p>
          </div>
          <div className="specialty_cards_grid">
            {specialtyCards.map((card, index) => (
              <div
                key={index}
                className="specialty_card"
                style={{ backgroundImage: `url(${card.image})` }}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="specialty_card_overlay" />
                <div className="specialty_card_label">{card.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* img section */}

      <div className="parent clinic_img_parent">
        <img
          src={clnic_img}
          alt="Modern treatment room at Denza Dental Center in Pune"
          className="clinic_img"
          data-aos="fade-up"
        />
      </div>

      <div className="faq_section">
        <div className="faq_content" data-aos="fade-up">
          <h2 data-aos="fade-up" data-aos-delay="100">
            Frequently Asked <span className="strongg">Questions</span>
          </h2>
          <div className="faq_list">
            <div className="accordian">
              {faqs.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    className="accordian_item"
                    key={item.question}
                    data-aos="fade-up"
                    data-aos-delay={index * 80}
                  >
                    <button
                      aria-controls={`dental-tourism-faq-${index}`}
                      aria-expanded={isOpen}
                      className="accordian_title"
                      onClick={() => toggleFaq(index)}
                      type="button"
                    >
                      <h3>{item.question}</h3>
                      <span className="count" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    <div
                      aria-hidden={!isOpen}
                      className={`accordian_desc ${isOpen ? "active" : ""}`}
                      id={`dental-tourism-faq-${index}`}
                    >
                      <div className="left">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div
        className="parent book_cons_parent"
        style={{
          backgroundImage: `linear-gradient(rgba(65, 65, 65, 0.8), rgba(44, 43, 43, 0.19)), url(${serviceHero})`,
        }}
      >
        <div className="cont book_cons_cont">
          <div className="box_box">
            <div className="name_mname">Start Your Smile Journey Today </div>
            <span className="name_mname_namme">
              Book your consultation with Denza Dental{" "}
            </span>

            <div>
              <div className="cta_buttons">
                <Link to="/contact-us" className="cta_primary">
                  Book a consultation
                </Link>
                <a
                  href="https://wa.me/+917028131132"
                  target="_blank"
                  rel="noreferrer"
                  className="cta_secondary"
                >
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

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

export default DentalTourism;
