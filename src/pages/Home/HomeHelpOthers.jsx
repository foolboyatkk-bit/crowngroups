import React from "react";
import helpOthersImg from "../../assets/education.jpg";
import AttractionsIcon from "@mui/icons-material/Attractions";
import styles from "../../styles/css/home2.module.css";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/variant";

export default function HomeHelpOthers() {
  return (
    <section>
      <div className={styles.helpOthers_content}>
        <motion.img
          variants={fadeIn("right", 0.3)}
          initial="hidden"
          whileInView="show"
          src={helpOthersImg}
          alt=""
          className=""
        />

        <motion.div
          variants={fadeIn("left", 0.3)}
          initial="hidden"
          whileInView="show"
          className={styles.cards_container}
        >
          <div className={styles.card}>
            <AttractionsIcon fontSize="large" />

            <div>
              <h5>We Offer a Range of Professional Courses</h5>
              <p>
                Explore our wide range of fire safety training, distance
                education programs, and career enhancement courses tailored to
                help you succeed in your career. We provide certified training
                that ensures you gain the necessary skills and knowledge to
                excel.
              </p>
            </div>
          </div>
          <div className={styles.card}>
            <AttractionsIcon fontSize="large" />

            <div>
              <h5>Building Careers, Changing Lives</h5>
              <p>
                Our mission is not only to provide education but to transform
                lives by empowering individuals through knowledge and practical
                skills. We are committed to helping you achieve your career
                aspirations and making a positive impact in society.
              </p>
            </div>
          </div>
          <div className={styles.card}>
            <AttractionsIcon fontSize="large" />

            <div>
              <h5>Complete Support for Your Learning Journey</h5>
              <p>
                From course selection to certification, we provide end-to-end
                support to ensure your learning journey is smooth. Our team is
                always available to answer your queries, guide you through the
                process, and provide career assistance after your training.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
