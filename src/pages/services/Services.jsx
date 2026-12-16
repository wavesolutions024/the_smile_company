import React from "react";
import { Link } from "react-router-dom";
import PageTopBanner from "../../comp/page_top/PageTopBanner";
import smileDesignImage from "../../assets/service/Smile_design.jpeg";
import veneersImage from "../../assets/service/veneers.jpeg";
import implantsImage from "../../assets/service/dental_implants.jpeg";
import rehabilitationImage from "../../assets/service/full mouth-rehabilitation.jpg";
import bracesImage from "../../assets/service/Braces_Aligners.jpeg";
import rootCanalImage from "../../assets/painless_root.jpeg";
import kidsImage from "../../assets/service/kids_dentistry.jpeg";
import digitalScansImage from "../../assets/hero_section/clinic_img1.jpg";
import scalingImage from "../../assets/service/service3.webp";
import whiteningImage from "../../assets/service/creating beautiful smile.png";
import "./Services.scss";

const services = [
  {
    category: "COSMETIC DENTISTRY",
    title: "Smile Designing",
    description:
      "Personalized smile transformations combining thoughtful planning with conservative cosmetic treatments.",
    image: smileDesignImage,
    path: "/smile-designing",
    subServices: [
      { title: "Smile Analysis & Consultation", path: "/smile-analysis-consultation" },
      { title: "Tooth Reshaping", path: "/tooth-reshaping" },
      { title: "Composite Bonding", path: "/composite-bonding" },
    ],
  },
  {
    category: "COSMETIC DENTISTRY",
    title: "Veneers & Laminates",
    description:
      "Custom veneers refine the shape, shade, and symmetry of your smile for a natural-looking result.",
    image: veneersImage,
    path: "/porcelain-veneers-treatment",
    subServices: [
      { title: "Porcelain Veneers", path: "/porcelain-veneers-treatment" },
      { title: "Composite Veneers", path: "/composite-veneers" },
      { title: "Composite Bonding", path: "/composite-bonding" },
    ],
  },
  {
    category: "RESTORATIVE DENTISTRY",
    title: "Dental Implants",
    description:
      "Restore missing teeth with treatment planned around your needs, from single-tooth replacement to full-arch care.",
    image: implantsImage,
    path: "/dental-implants-treatment",
    subServices: [
      { title: "All-on-4 & All-on-6 Implants", path: "/all-on-four-and-all-on-six-dental-implants" },
      { title: "Implant-Supported Overdentures", path: "/implant-supported-overdenture" },
    ],
  },
  {
    category: "RESTORATIVE DENTISTRY",
    title: "Full Mouth Rehabilitation",
    description:
      "A coordinated treatment plan can restore comfort, function, and confidence across your smile.",
    image: rehabilitationImage,
    path: "/full-mouth-rehabilitation",
    subServices: [
      { title: "Dental Crowns", path: "/dental-crowns" },
      { title: "Crowns & Bridges", path: "/crowns-bridges" },
      { title: "Denture Treatment", path: "/denture-treatment" },
    ],
  },
  {
    category: "ORTHODONTIC TREATMENTS",
    title: "Braces & Aligners",
    description:
      "Choose from modern orthodontic options designed to gradually align your teeth and bite.",
    image: bracesImage,
    path: "/orthodontic-treatments",
    subServices: [
      { title: "Clear Aligners", path: "/clear-aligners" },
      { title: "Ceramic Braces", path: "/ceramic-braces" },
      { title: "Metal Braces", path: "/metal-braces" },
      { title: "Lingual Braces", path: "/lingual-braces" },
    ],
  },
  {
    category: "ENDODONTIC CARE",
    title: "Painless Root Canal Treatment",
    description:
      "Relieve tooth pain and preserve your natural tooth with precise, patient-focused root canal care.",
    image: rootCanalImage,
    path: "/root-canal-treatment",
    subServices: [
      { title: "Root Canal Treatment", path: "/root-canal-treatment" },
      { title: "Root Canal Retreatment", path: "/root-canal-retreatment" },
    ],
  },
  {
    category: "PEDIATRIC DENTISTRY",
    title: "Kids Dentistry",
    description:
      "Gentle, age-appropriate dental visits help children build healthy habits and confident smiles.",
    image: kidsImage,
    path: "/pediatric-dentistry",
    subServices: [
      { title: "Children's Dental Check-ups", path: "/dental-check-ups" },
      { title: "Tooth-Colored Fillings", path: "/tooth-colored-filling" },
      { title: "Gentle Tooth Extractions", path: "/tooth-extraction" },
    ],
  },
  {
    category: "DIGITAL DENTISTRY",
    title: "Digital X-rays & Scans",
    description:
      "Digital imaging supports clear diagnosis and precise treatment planning with efficient modern scans.",
    image: digitalScansImage,
    path: "/dental-x-ray",
    subServices: [
      { title: "Digital Dental X-rays", path: "/dental-x-ray" },
      { title: "CBCT 3D Imaging", path: "/cbct-3d-machine" },
      { title: "Intraoral Scanning", path: "/intra-oral-scanning" },
    ],
  },
  {
    category: "PREVENTIVE DENTISTRY",
    title: "Scaling & Polishing",
    description:
      "Professional cleaning removes plaque and buildup to support healthier teeth and gums.",
    image: scalingImage,
    path: "/teeth-cleaning",
    subServices: [
      { title: "Professional Teeth Cleaning", path: "/teeth-cleaning" },
      { title: "Guided Biofilm Therapy", path: "/gbt-cleaning" },
      { title: "Preventive Dental Check-ups", path: "/dental-check-ups" },
    ],
  },
  {
    category: "COSMETIC DENTISTRY",
    title: "Teeth Whitening",
    description:
      "Professional whitening options brighten your smile with care and guidance from your dental team.",
    image: whiteningImage,
    path: "/teeth-whitening-treatment",
    subServices: [
      { title: "Professional Teeth Whitening", path: "/teeth-whitening-treatment" },
      { title: "Smile Analysis & Consultation", path: "/smile-analysis-consultation" },
    ],
  },
];

const Services = () => (
  <main className="services-page">
    <PageTopBanner
      title="Our Dental Services"
      breadcrumbTitle="Services"
      subtitle="Specialist-led care for every stage of your smile."
    />

    <section className="services-page__catalog" aria-label="Dental services">
      {services.map((service, index) => (
        <article className="services-page__card" key={service.title}>
          <div className="services-page__image">
            <img
              src={service.image}
              alt={`${service.title} at Denza Dental Center`}
              loading="lazy"
            />
            <span className="services-page__number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="services-page__content">
            <span className="services-page__category">{service.category}</span>
            <h2>{service.title}</h2>
            <p className="services-page__description">{service.description}</p>

            <ul className="services-page__subservices">
              {service.subServices.map((subService) => (
                <li key={subService.path + subService.title}>
                  <Link to={subService.path}>{subService.title}</Link>
                </li>
              ))}
            </ul>

            <Link className="services-page__button" to={service.path}>
              Explore Treatment <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ))}
    </section>
  </main>
);

export default Services;
