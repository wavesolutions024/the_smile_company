import React from "react";
import "./GradientHeading.scss";

const GradientHeading = ({ text, className = "" }) => {
  return (
    <div>
      <h2 className={`gradient_heading ${className}`}>{text}</h2>
    </div>
  );
};

export default GradientHeading;
