import React from "react";
import heroImg from "../../assets/hero-img.jpeg";
import styles from "../../styles/css/home2.module.css";
import Button from "../../components/Button";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/variant";

export default function HomeHero() {
  return (
    <section className={styles.hero}>
      <motion.img
        src={heroImg}
        className="images2"
        alt=""
        variants={fadeIn("right", 0.3)}
        initial="hidden"
        whileInView="show"
      />

      <motion.div
        variants={fadeIn("left", 0.3)}
        initial="hidden"
        whileInView="show"
        className={styles.hero_content}
      >
        <h1>
          Empower Your Future with Crown Group's  Distance
          Education Courses &  Fire Safety Engineering 
        </h1>

        <p>
          At Crown Group, our certified training programs are designed to
          provide hands-on knowledge in fire safety, emergency preparedness, and
          disaster management, ensuring you gain practical skills that can save
          lives and protect property. Additionally, our distance education
          programs offer the flexibility to study from anywhere, allowing you to
          pursue your career goals without compromising your current
          commitments.
        </p>
        <div className={styles.home_button}>
          <Button>Get Started</Button>
          <button className={styles.demo_button}>Book a Demo</button>
        </div>
      </motion.div>
    </section>
  );
}
