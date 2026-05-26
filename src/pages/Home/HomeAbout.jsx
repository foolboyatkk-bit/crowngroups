import React from "react";
import aboutImg from "../../assets/aboutUs_img.webp";
import styles from "../../styles/css/home2.module.css";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/variant";

export default function HomeAbout() {
  return (
    <section className={styles.home_about}>
      <motion.img
        variants={fadeIn("right", 0.3)}
        initial="hidden"
        whileInView="show"
        src={aboutImg}
        alt="fire and safety about"
      />

      <motion.div
        variants={fadeIn("left", 0.3)}
        initial="hidden"
        whileInView="show"
        className={styles.home_about_content}
      >
        <h5>About us</h5>

        <h3>Know Your Home’s Safety – Expert Evaluation & Protection</h3>

        <p>
          "Every home has hidden risks that can lead to fire hazards, electrical
          failures, or other safety concerns. Our expert home evaluation service
          helps you detect potential dangers before they become serious threats.
          We assess fire safety measures, electrical systems, emergency exits,
          and overall home security to provide a comprehensive safety report.
          Whether you're moving into a new home or enhancing the safety of your
          current one, our evaluation ensures peace of mind for you and hour
          loved ones. Stay prepared, stay safe – because protecting your home
          starts with knowing its risks!" Let me know if you'd like more
          changes!
        </p>

        <h4>
          Assess risks, enhance safety, and secure your home with professional
          evaluation.Stay prepared, stay safe – because protecting your home
          starts with knowing its risks!" Let me know if you'd like more
          changes!
        </h4>
      </motion.div>
    </section>
  );
}
