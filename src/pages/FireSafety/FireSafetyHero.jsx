import React from "react";
import heroImg from "../../assets/fire_safety/details-img1.jpg";
import "../../styles/scss/fire-safety.scss";

export default function FireSafetyHero() {
  return (
    <section className="hero-img-container">
      <img src="/Characters.png" alt="" className="object-contain"/>

      <div className="content">
        <h1>Fire & Safety</h1>
      </div>
    </section>
  );
}
