import React from "react";
import heroImg from "../../assets/litning/light1.png";
import "../../styles/scss/lightning.scss";
export default function LightningHero() {
  return (
    <section className="hero-img-container">
      <img className="" src={heroImg} alt="" />

      <div className="content">
        <h1 className="">Lightning Protection system</h1>
      </div>
    </section>
  );
}
