import React from "react";
import { Link } from "react-router-dom";
import "./PageTopBanner.scss";
import heroImage from "../../assets/service_hero.png";

const PageTopBanner = ({
  title,
  breadcrumbTitle,
  subtitle = "Where healthy smiles flow naturally",
  backgroundImage = heroImage,
}) => {
  return (
    <section className="page-top-banner">
      <img
        className="page-top-banner__background"
        src={backgroundImage || heroImage}
        alt=""
        aria-hidden="true"
      />
      <div className="page-top-banner__overlay" aria-hidden="true" />
      <div className="page-top-banner__ornaments" aria-hidden="true">
 
      </div>

      <div className="page-top-banner__content">
        <nav className="page-top-banner__breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{breadcrumbTitle || title}</span>
        </nav>

        <h1 key={title} className="page-top-banner__title">
          {title}
        </h1>
        {subtitle && <p className="page-top-banner__subtitle">{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageTopBanner;
