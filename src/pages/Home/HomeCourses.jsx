import React from "react";
import { motion } from "framer-motion";
import styles from "../../styles/css/home2.module.css";
import courseImg from "../../assets/fire_safety/service-banner.jpg";
import Button from "../../components/Button";
import { Link } from "react-router-dom";
import guidance from "../../assets/fire_safety/guidance.jpeg";
import carrier_guidance from "../../assets/fire_safety/career-guidance.webp";
import digial from "../../assets/fire_safety/digital.jpeg";
import education from "../../assets/fire_safety/education.jpeg";
import details from "../../assets/fire_safety/details-img.jpg";
import lightning from "../../assets/fire_safety/lightening.webp";
import { fadeIn } from "../../utils/variant";

export default function HomeCourses() {
  return (
    <>
      <motion.h3
        variants={fadeIn("up", 0.3)}
        initial="hidden"
        whileInView="show"
        whileHover={{ scale: 1.05 }}
        className={styles.course_title}
      >
        Explore Our Career-Oriented Courses
      </motion.h3>
      <section className={styles.courseSection}>
        {/* Card 1 - Admission & Guidance */}
        <motion.div
          className={styles.course_card}
          variants={fadeIn("up", 0.3)}
          initial="hidden"
          whileInView="show"
          whileHover={{ scale: 1.05 }} // Add hover effect
        >
          <img src={guidance} alt="Admission & Guidance" />
          <div className={styles.content}>
            <h4>Admission & Guidance</h4>
            <p>
              Get expert assistance with admissions and career guidance to help
              you choose the right course for a bright future. Our team provides
              professional guidance to ensure you make informed career
              decisions.
            </p>
          </div>
          <div className={styles.button}>
            <Button>
              <Link to="admission-guidance">View More</Link>
            </Button>
          </div>
        </motion.div>

        {/* Card 2 - Career Guidance */}
        <motion.div
          className={styles.course_card}
          variants={fadeIn("up", 0.4)}
          initial="hidden"
          whileInView="show"
          whileHover={{ scale: 1.05 }}
        >
          <img src={carrier_guidance} alt="Career Guidance" />
          <div className={styles.content}>
            <h4>Career Guidance</h4>
            <p>
              We provide personalized career guidance to help you identify the
              best career path based on your skills, interests, and goals. Our
              mission is to guide you toward a successful and fulfilling career.
            </p>
          </div>
          <div className={styles.button}>
            <Button>
              <Link to="admission-guidance">View More</Link>
            </Button>
          </div>
        </motion.div>

        {/* Card 3 - Digital Marketing */}
        <motion.div
          className={styles.course_card}
          variants={fadeIn("up", 0.3)}
          initial="hidden"
          whileInView="show"
          whileHover={{ scale: 1.05 }}
        >
          <img src={digial} alt="Digital, SMS, Marketing" />
          <div className={styles.content}>
            <h4>Digital, SMS & Marketing</h4>
            <p>
              Learn the power of Digital Marketing, SMS Marketing, and Online
              Promotions to grow any business. This course covers SEO, Social
              Media Marketing, and Customer Engagement strategies.
            </p>
          </div>
          <div className={styles.button}>
            <Button>
              <Link to="digital">View More</Link>
            </Button>
          </div>
        </motion.div>

        {/* Card 4 - Distance Education */}
        <motion.div
          className={styles.course_card}
          variants={fadeIn("up", 0.3)}
          initial="hidden"
          whileInView="show"
          whileHover={{ scale: 1.05 }}
        >
          <img src={education} alt="Education" />
          <div className={styles.content}>
            <h4>Distance Education</h4>
            <p>
              Enhance your career through our Distance Education Programs,
              allowing you to study from anywhere and at any time. Earn
              certifications that boost your career opportunities.
            </p>
          </div>
          <div className={styles.button}>
            <Button>
              <Link to="distance-education">View More</Link>
            </Button>
          </div>
        </motion.div>

        {/* Card 5 - Fire Safety Training */}
        <motion.div
          className={styles.course_card}
          variants={fadeIn("up", .3)}
          initial="hidden"
          whileInView="show"
          whileHover={{ scale: 1.05 }}
        >
          <img src={details} alt="Fire & Safety" />
          <div className={styles.content}>
            <h4>Fire & Safety Training</h4>
            <p>
              Our Fire & Safety Training course covers fire prevention, fire
              extinguisher handling, emergency response, and first-aid training.
              Ensure the safety of lives and properties with expert guidance.
            </p>
          </div>
          <div className={styles.button}>
            <Button>
              <Link to="fire-safety">View More</Link>
            </Button>
          </div>
        </motion.div>

        {/* Card 6 - Lightning Protection */}
        <motion.div
          className={styles.course_card}
          variants={fadeIn("up", .3)}
          initial="hidden"
          whileInView="show"
          whileHover={{ scale: 1.05 }}
        >
          <img src={lightning} alt="Lightning Protection System" />
          <div className={styles.content}>
            <h4>Lightning Protection System</h4>
            <p>
              Learn how to design and install Lightning Protection Systems to
              safeguard buildings from electric surges caused by lightning. Our
              course provides practical knowledge for real-world applications.
            </p>
          </div>
          <div className={styles.button}>
            <Button>
              <Link to="lightning-protection">View More</Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
