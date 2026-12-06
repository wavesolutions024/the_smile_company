import React, { useRef, useState } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiClock,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import "./Contact.scss";
import { Helmet } from "react-helmet";
import img4 from "../../assets/about_section/img5.webp";
import PageTopBanner from "../../comp/page_top/PageTopBanner";

const bookingServices = [
  "Dental Implants",
  "Smile Designing",
  "Root Canal Treatment",
  "Braces & Aligners",
  "Veneers & Laminates",
  "Full Mouth Rehabilitation",
  "Kids Dentistry",
  "Digital X-rays & Scans",
  "Scaling & Polishing",
  "Teeth Whitening",
];

const bookingSteps = ["Service", "Details", "Schedule"];

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [leftAccordion, setLeftAccordion] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [selectedService, setSelectedService] = useState("");
  const [stepError, setStepError] = useState("");
  const formRef = useRef(null);
  const today = new Date();
  const minimumDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1,
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  function continueBooking() {
    if (activeStep === 0 && !selectedService) {
      setStepError("Please choose a service to continue.");
      return;
    }

    if (activeStep === 1) {
      const currentStep = formRef.current?.querySelector(
        '[data-booking-step="1"]',
      );
      const invalidField = currentStep?.querySelector(":invalid");

      if (invalidField) {
        invalidField.reportValidity();
        return;
      }
    }

    setStepError("");
    setActiveStep((step) => Math.min(step + 1, bookingSteps.length - 1));
  }

  function Submit(e) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    formData.append("Date", new Date().toDateString());
    formData.append("type", "Contact");
    setIsSubmitting(true);

    fetch(
      "https://script.google.com/macros/s/AKfycbyR-drlnKnz_7saPjdbKKL430xYpDcrTohd_jKzUjtoiUE8wWywUG4a-dQrqgEbvSDL/exec",
      { method: "POST", body: formData },
    )
      .then((response) => response.text())
      .then(() => {
        setIsSubmitting(false);
        alert("Form submitted successfully!");
        formElement.reset();
        setActiveStep(0);
        setSelectedService("");
        setStepError("");
      })
      .catch((error) => {
        console.error("Error:", error);
        setIsSubmitting(false);
        alert("Something went wrong. Please try again.");
      });
  }

  const accordianContent = [
    {
      title: "How do I book an appointment at Denza Dental? ",
      description:
        "You can book an appointment at Denza Dental, the Best Dental Clinic in Kharadi, by calling +91 7028 131 132, using the Book Appointment button on our website, or filling out the enquiry form on this page.  ",
    },
    {
      title: "Where is Denza Dental located in Kharadi? ",
      description:
        "Denza Dental Center is located at Office No. 111, First Floor, Zen Square, Opp Marvel Enigma, Kharadi, Pune - 411014 — easily accessible from all parts of Kharadi and Pune.  ",
    },
    {
      title: "What are Denza Dental's clinic timings? ",
      description:
        "Denza Dental is open from 9:00 AM to 9:00 PM, all days of the week, making it convenient to book an appointment with the Best Dentist in Kharadi at a time that suits you. ",
    },
    {
      title: "Do I need an appointment, or can I walk in?",
      description:
        "We recommend booking an appointment in advance by calling +91 7028 131 132 or using our online form, so our specialists can give you their full attention without a long wait. ",
    },
    {
      title: "Is Denza Dental easy to find near Zen Square, Kharadi?",
      description:
        "Yes. Denza Dental Center is located at Zen Square, opposite Marvel Enigma in Kharadi, Pune — a wellknown landmark that makes the clinic simple to locate for both local and first-time patients. ",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Denza Dental Center | Dentist in Kharadi, Pune</title>

        <meta
          name="description"
          content="Contact Denza Dental Center in Kharadi, Pune to book a dental consultation. Find our clinic address, phone number, timings and appointment information."
        />

        <meta
          name="keywords"
          content="
          Denza Dental Center,
          Denza Dental,
          Denza Dentistry,
          Contact Denza Dental Center,
          Denza Dental contact,
          Denza Dental phone number,
          Denza Dental address,
          Denza Dental Kharadi,
          Denza Dental Pune,
          dental clinic Kharadi Pune,
          dentist Kharadi Pune,
          dentist near Kharadi Pune,
          dental clinic near Marvel Enigma Kharadi,
          dentist near Marvel Enigma Kharadi,
          dental appointment Kharadi,
          dental consultation Kharadi,
          dentist appointment Pune,
          dental consultation Pune,
          dental clinic Pune,
          specialist dentist Kharadi,
          MDS dentist Kharadi Pune,
          dental clinic near me Kharadi
        "
        />

        <link rel="canonical" href="https://denzadental.com/contact-us" />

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
          content="Contact Denza Dental Center | Dentist in Kharadi, Pune"
        />

        <meta
          property="og:description"
          content="Contact Denza Dental Center in Kharadi, Pune to book a dental consultation. Find our clinic address, phone number, timings and appointment information."
        />

        <meta property="og:url" content="https://denzadental.com/contact-us" />

        <meta
          property="og:image"
          content="https://denzadental.com/og-image.jpg"
        />

        <meta
          property="og:image:alt"
          content="Denza Dental Center in Kharadi, Pune"
        />

        <meta property="og:locale" content="en_IN" />
      </Helmet>
      {/* <div className="parent dental_tourish_parent">
        <div className="overlay"></div>

        <div className="cont dental_tourish_cont">
          <div className="hero_content">
            <h1>Connect with Denza Dental </h1>
            <p>
              Experience expert care and personalized support from our dedicated
              dental team.{" "}
            </p>
          </div>
        </div>
      </div> */}

      <PageTopBanner
        title="Contact Denza Dental Center"
        breadcrumbTitle="Contact"
        subtitle="Contact our team for appointments, treatment questions, and directions to our Kharadi clinic."
      />

      <section className="contact-page">
        <div className="contact-page__layout">
          <div className="contact-page__information">
            <h2 className="contact-page__heading">Get in Touch</h2>
            <p className="contact-page__intro">
              Our team is here to help with appointments, treatment questions,
              and everything in between.
            </p>

            <div className="contact-page__details">
              <a
                className="contact-info-card"
                href="https://maps.google.com/?q=Denza+Dental+Center+Office+No+111+Zen+Square+Kharadi+Pune+411014"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-info-card__icon" aria-hidden="true">
                  <FiMapPin />
                </span>
                <span className="contact-info-card__copy">
                  <span className="contact-info-card__label">Visit</span>
                  <span>
                    Denza Dental Center, Office No. 111, First Floor, Zen
                    Square, Opp. Marvel Enigma, Kharadi, Pune - 411014
                  </span>
                </span>
              </a>

              <a className="contact-info-card" href="tel:+917028131132">
                <span className="contact-info-card__icon" aria-hidden="true">
                  <FiPhone />
                </span>
                <span className="contact-info-card__copy">
                  <span className="contact-info-card__label">Call</span>
                  <span>+91 7028 131 132</span>
                </span>
              </a>

              <a
                className="contact-info-card"
                href="mailto:denzadentalcenter@gmail.com"
              >
                <span className="contact-info-card__icon" aria-hidden="true">
                  <FiMail />
                </span>
                <span className="contact-info-card__copy">
                  <span className="contact-info-card__label">Email</span>
                  <span>denzadentalcenter@gmail.com</span>
                </span>
              </a>

              <div className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">
                  <FiClock />
                </span>
                <span className="contact-info-card__copy">
                  <span className="contact-info-card__label">Hours</span>
                  <span>All days · 9:00 AM – 9:00 PM</span>
                </span>
              </div>
            </div>
          </div>

          <div className="contact-page__booking">
            <h2 className="contact-page__heading">Book Your Visit</h2>

            <form ref={formRef} className="booking-card" onSubmit={Submit}>
              <ol className="booking-progress" aria-label="Booking steps">
                {bookingSteps.map((step, index) => (
                  <li
                    className={`booking-progress__step${
                      activeStep === index ? " is-active" : ""
                    }${activeStep > index ? " is-complete" : ""}`}
                    key={step}
                    aria-current={activeStep === index ? "step" : undefined}
                  >
                    <span className="booking-progress__number">
                      {index + 1}
                    </span>
                    <span className="booking-progress__label">{step}</span>
                  </li>
                ))}
              </ol>

              <input type="hidden" name="Service" value={selectedService} />

              <div
                className="booking-step"
                data-booking-step="0"
                hidden={activeStep !== 0}
              >
                <h3 className="booking-step__title">What can we help with?</h3>
                <div className="booking-services">
                  {bookingServices.map((service) => (
                    <button
                      aria-pressed={selectedService === service}
                      className={`booking-service${
                        selectedService === service ? " is-selected" : ""
                      }`}
                      key={service}
                      onClick={() => {
                        setSelectedService(service);
                        setStepError("");
                      }}
                      type="button"
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="booking-step"
                data-booking-step="1"
                hidden={activeStep !== 1}
              >
                <h3 className="booking-step__title">Your contact details</h3>
                <div className="booking-fields">
                  <label className="booking-field">
                    <span>First name</span>
                    <input
                      autoComplete="given-name"
                      name="FName"
                      placeholder="First name"
                      required={activeStep === 1}
                      type="text"
                    />
                  </label>
                  <label className="booking-field">
                    <span>Last name</span>
                    <input
                      autoComplete="family-name"
                      name="LName"
                      placeholder="Last name"
                      required={activeStep === 1}
                      type="text"
                    />
                  </label>
                  <label className="booking-field">
                    <span>Phone</span>
                    <input
                      autoComplete="tel"
                      name="Phone"
                      placeholder="Phone number"
                      required={activeStep === 1}
                      type="tel"
                    />
                  </label>
                  <label className="booking-field">
                    <span>Email</span>
                    <input
                      autoComplete="email"
                      name="Email"
                      placeholder="Email address"
                      required={activeStep === 1}
                      type="email"
                    />
                  </label>
                  <label className="booking-field booking-field--wide">
                    <span>Message</span>
                    <textarea
                      name="Message"
                      placeholder="Share any details you would like us to know"
                      required={activeStep === 1}
                      rows="3"
                    />
                  </label>
                </div>
              </div>

              <div
                className="booking-step"
                data-booking-step="2"
                hidden={activeStep !== 2}
              >
                <h3 className="booking-step__title">Choose a preferred time</h3>
                <div className="booking-fields">
                  <label className="booking-field">
                    <span>Preferred date</span>
                    <input
                      min={minimumDate}
                      name="Appointment_Date"
                      required={activeStep === 2}
                      type="date"
                    />
                  </label>
                  <label className="booking-field">
                    <span>Preferred time</span>
                    <select
                      defaultValue=""
                      name="Preferred_Time"
                      required={activeStep === 2}
                    >
                      <option disabled value="">
                        Select a time
                      </option>
                      <option value="Morning (9 AM - 12 PM)">
                        Morning (9 AM - 12 PM)
                      </option>
                      <option value="Afternoon (12 PM - 4 PM)">
                        Afternoon (12 PM - 4 PM)
                      </option>
                      <option value="Evening (4 PM - 9 PM)">
                        Evening (4 PM - 9 PM)
                      </option>
                    </select>
                  </label>
                </div>
                <p className="booking-note">
                  Your preferred time is a request. Our team will contact you to
                  confirm availability.
                </p>
              </div>

              {stepError && (
                <p className="booking-error" role="alert">
                  {stepError}
                </p>
              )}

              <div className="booking-actions">
                <button
                  className="booking-button booking-button--back"
                  disabled={activeStep === 0 || isSubmitting}
                  onClick={() => {
                    setStepError("");
                    setActiveStep((step) => Math.max(step - 1, 0));
                  }}
                  type="button"
                >
                  <FiArrowLeft aria-hidden="true" />
                  Back
                </button>

                {activeStep < bookingSteps.length - 1 ? (
                  <button
                    className="booking-button booking-button--primary"
                    disabled={isSubmitting}
                    onClick={continueBooking}
                    type="button"
                  >
                    Continue
                    <FiArrowRight aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    className="booking-button booking-button--primary"
                    disabled={isSubmitting}
                    type="submit"
                  >
                    {isSubmitting ? "Submitting..." : "Request Visit"}
                    <FiArrowRight aria-hidden="true" />
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* faq */}

      <div class="why_choose_parent bg-img-cover parent">
        <div class="why_choose_cont cont">
          <h1>
            Frequently Asked <span className="strongg">Questions</span>{" "}
          </h1>
          <div className="wc_left_right">
            <div class="wc_left">
              <div class="accordian">
                {accordianContent?.map((item, index) => (
                  <div class="accordian_item">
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

export default Contact;
