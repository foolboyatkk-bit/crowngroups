import React from "react";
import digitalAbout from "../../assets/fire_safety/digitalAbout.png";

export default function DigitalAbout() {
  return (
    <section className="digital-about">
      <img src={digitalAbout} alt="" />

      <div className="content">
        <h2>Empowering Brands with Digital Innovation</h2>

        <div className="para-content">
          <p>
            In today's fast-evolving world, digital solutions are
            revolutionizing fire safety. From smart fire detection systems to
            AI-powered risk assessments, technology is making it easier to
            prevent, detect, and respond to fire hazards effectively.
          </p>
          <p>
            Our digital fire safety solutions provide real-time monitoring,
            predictive analytics, and automated alerts, ensuring a proactive
            approach to fire prevention. By integrating cutting-edge technology,
            we help businesses and individuals safeguard lives and property with
            greater efficiency and precision. Stay ahead with the latest in fire
            safety innovation—because when it comes to protection, every second
            counts.
          </p>
        </div>
      </div>
    </section>
  );
}
