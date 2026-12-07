import { Link } from "react-router-dom";
import "./Technologies.scss";
import cbctImage from "../../assets/hero_section/clinic_img1.jpg";
import scanningImage from "../../assets/technology/img16.webp";
import lasersImage from "../../assets/technology/Dental lasers.png";
import gbtCleaningImage from "../../assets/technology/GBT Cleaning — Guided Biofilm Therapy.png";
import gbtMachineImage from "../../assets/technology/GBT Machine.png";
import loupesImage from "../../assets/technology/Dental_Loupes.png";
import sedationImage from "../../assets/technology/laugh.png";
import PageTopBanner from "../../comp/page_top/PageTopBanner";

const technologies = [
  {
    title: "CBCT 3D IMAGING",
    description:
      "Detailed three-dimensional imaging supports accurate diagnosis and treatment planning.",
    image: cbctImage,
    alt: "Denza Dental Center treatment room",
    path: "/cbct-3d-machine",
  },
  {
    title: "3D Intra Oral Scanning",
    description:
      "Digital scans capture precise impressions in a comfortable, efficient way.",
    image: scanningImage,
    alt: "Dental examination at Denza Dental Center",
    path: "/intra-oral-scanning",
  },
  {
    title: "Dental Lasers",
    description:
      "Focused laser technology supports precision during dental procedures.",
    image: lasersImage,
    alt: "Modern dental treatment room",
    path: "/dental-lasers",
  },
  {
    title: "GBT Cleaning",
    description:
      "Guided Biofilm Therapy uses a structured approach to professional dental cleaning.",
    image: gbtCleaningImage,
    alt: "Dental care room at Denza Dental Center",
    path: "/gbt-cleaning",
  },
  {
    title: "GBT Machine",
    description:
      "The GBT system supports a gentle and thorough biofilm removal process.",
    image: gbtMachineImage,
    alt: "Dental implant model",
    path: "/gbt-machine",
  },
  {
    title: "Dental Loupes",
    description:
      "Magnification helps clinicians see fine details during dental procedures.",
    image: loupesImage,
    alt: "Denza Dental Center patient lounge",
    path: "/dental-loupes",
  },
  {
    title: "Conscious Sedation (Laughing Gas)",
    description:
      "Conscious sedation can help patients feel more relaxed during dental care.",
    image: sedationImage,
    alt: "Denza Dental Center dental team",
    path: "/laughing-gas",
  },
];

const Technologies = () => (
  <>
    <PageTopBanner title="Dental Technologies" breadcrumbTitle="Technology" />

    <main className="technologies_page">
      <div className="technologies_list">
        {technologies.map((technology, index) => (
          <article className="technology_card" key={technology.path}>
            <div className="technology_card_image">
              <img
                src={technology.image}
                alt={technology.alt}
                loading={index === 0 ? "eager" : "lazy"}
              />
              <span className="technology_card_number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="technology_card_content">
              <span className="technology_card_kicker">Dental Technology</span>
              <h1>{technology.title}</h1>
              <span className="technology_card_divider" aria-hidden="true" />
              <p>{technology.description}</p>
              <Link to={technology.path} className="technology_card_link">
                Explore Technology
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  </>
);

export default Technologies;
