import React from "react";
import abouthero from "../../assets/fire_safety/about-hero.jpg";
import styles from "../../styles/css/about.module.css";
import pic2 from '../../assets/about/about11.png'

export default function AboutHero() {
  return (
    <section className={styles.aboutHero}>
      <img src={pic2} alt="" />

      <div className={styles.about_hero_content}>
        <h1>ABOUT US</h1>
      </div>
    </section>
  );
}
