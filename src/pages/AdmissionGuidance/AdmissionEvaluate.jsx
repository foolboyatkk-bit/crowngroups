import React from "react";
import education from "../../assets/fire_safety/education.jpeg";

export default function AdmissionEvaluate() {
  return (
    <section className="evaluate">
      <img src={education} alt="Education" className="evaluate-image" />

      <div className="evaluate-content">
        <h3 className="evaluate-title">Admission & Guidance</h3>

        <p className="evaluate-text">
          We provide expert guidance and support to help you navigate the
          admission process effortlessly. Our team ensures you make informed
          decisions for a successful educational journey.
        </p>

        <ul className="evaluate-list">
          <li>Application Assistance</li>
          <li>Course Selection</li>
          <li>Career Counseling</li>
          <li>Financial Aid Guidance</li>
          <li>Interview Preparation</li>
        </ul>
      </div>
    </section>
  );
}
