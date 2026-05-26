import React from "react";
import AddHomeIcon from "@mui/icons-material/AddHome";
import styles from "../../styles/css/home2.module.css";
import { serviceCardContent } from "../../lib/constants";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/variant";

export default function HomeService() {
  return (
    <section style={{ marginBlock: "3rem" }}>
      <motion.div
        variants={fadeIn("up", 0.3)}
        initial="hidden"
        whileInView="show"
        className={styles.home_servies_heading}
      >
        <h3>Our Services – Always Ready to Help You Succeed</h3>
        <p>
          At Crown Group, we are committed to providing high-quality services
          designed to empower individuals in their careers. Our wide range of
          services includes fire safety training, distance education courses,
          career development programs, and professional certifications. We
          ensure that you gain the skills, knowledge, and practical experience
          needed to succeed in your career journey. Whether you want to advance
          your career, learn new skills, or enhance your knowledge, we are
          always ready to help you achieve your goals.
        </p>
      </motion.div>

      <div className={styles.home_servies_cards}>
        {serviceCardContent.map((item) => (
          <motion.div
            variants={fadeIn("up", 0.3)}
            initial="hidden"
            whileInView="show"
            key={item.id}
            className={styles.home_servies_card} 
          >
            <item.icon fontSize="large" />
            <h5>{item.title}</h5>
            <p>{item.content}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
