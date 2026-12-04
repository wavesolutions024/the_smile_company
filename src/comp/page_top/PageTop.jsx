import React from "react";
import "./PageTop.scss";
import { Link } from "react-router-dom";

const PageTop = ({
  title = "Dental Check Up Services",
  phone = " +91 7028 131 132",
  contactPath = "/contact-us",
  mapUrl = "https://maps.app.goo.gl/qpDHtLS9RFBgUtvS7",
  consultantLabel = "Book Your Consultation",
  callLabel = "Call",
  directionLabel = "Get Directions",
}) => {
  return (
    <div className="parent general_dental_parent bg-img-cover">
      <marquee behavior="scroll" direction="left" scrollamount="20">
       {title} 
      </marquee>
      <div className="cont general_dental_cont">
        <div className="bts_grp">
          <Link to={contactPath} className="service1_btn">
            {consultantLabel}
          </Link>
          <a href={`tel:${phone}`} className="service1_btn call_btn">
            {callLabel} {phone}
          </a>
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="service1_btn"
          >
            {directionLabel}
          </a>
        </div>
      </div>
    </div>
  );
};

export default PageTop;
