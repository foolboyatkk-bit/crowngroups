import React from "react";
import banner from "../../assets/fire_safety/service-banner.jpg";
import styles from "../../styles/css/service.module.css";

export default function ServiceBanner() {
  return (
    <section className={styles.service_hero}>
      <img src={banner} alt="" />

      <h1>Our Courses</h1>
    </section>
  );
}
