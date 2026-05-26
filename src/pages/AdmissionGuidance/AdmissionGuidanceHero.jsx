import React from "react";
import guidance from "../../assets/fire_safety/students.jpg";
import "../../styles/scss/admission.scss";

export default function AdmissionGuidanceHero() {
  return (
    <section className="hero-img-container">
      <img src={guidance} alt="" />

      <div className="content">
        <h1>Admission & Guidance</h1>
      </div>
    </section>
  );
}
