import React from "react";
import classes from "../../styles/css/about.module.css";
import {motion} from "framer-motion";
import {fadeIn} from "../../utils/variant";
import whyus from "../../assets/fire_safety/whyus-about.jpg";
import aboutus from "../../assets/about-hero.webp";
import AboutHero from "../About/AboutHero";
import {style} from "framer-motion/client";
import {whyChooseUsData} from "../../lib/constants";

export default function About() {
  return (
    <>
      <AboutHero />
      <div className={classes.about}>
        <section className={classes.aboutUsSection}>
          <motion.div
            className={classes.aboutUs_Content}
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
          >
            <h3>Ensuring Safety, Preventing Fires, Protecting Lives</h3>
            <div className={classes.about_content}>
              <p>
                Crown Group was established may 2009. under the crown
                educational and charitable trust. is founded by M.Raj Kumar at Kanayakumari
                We work hard to provide excellent customer service to all our
                clients. Welcome to Crown Group Admission & Guidance, the best
                institute for Pharmacy,Engeering, Diploma courses, Nursing, Fire & Safety
                Engeering and all courses in Marthandam & Nagercoil. At Crown Group Admission &
                Guidance, we offer a range of courses that will equip you with
                the skills and knowledge you need to pursue a successful career
                in industry. Whether you want to become a lab technician,
                Pharmacy Assistant or anything in between, we have the right
                course for you. Our courses are designed to provide you with the
                best coaching and practical experience with high skilled
                trainers and high quality standardised study material and
                equipments.
              </p>

              <p>
                In addition to our fire safety services, we also provide
                distance education programs, empowering students and working
                professionals to pursue their academic and career goals without
                any limitations. Our distance learning courses in various fields
                open doors to new career opportunities while maintaining a
                strong focus on safety training and knowledge development.
              </p>
            </div>
          </motion.div>
          <motion.img
            src={aboutus}
            alt=""
            variants={fadeIn("left", 0.3)}
            initial="hidden"
            whileInView="show"
          />
        </section>

        <h3
          style={{
            textAlign: "center",
            paddingBlock: "1.5rem",
            fontSize: "3rem",
          }}
        >
          Our Culture
        </h3>
        <section className={classes.cardContainer}>
          <div className={classes.card}>
            <h4>Our Mission</h4>

            <p>
              At Crown Group, our mission is to create a fire-safe environment
              by providing top-quality fire protection solutions, training, and
              awareness programs that help individuals, businesses, and
              industries stay prepared for emergencies.
            </p>
          </div>
          <div className={classes.card}>
            <h4>Our Vission</h4>
            <p>
              Every home, office, and industrial space is equipped with fire
              protection knowledge and systems. Every individual has access to
              quality education through our distance learning courses.
              Communities and businesses are well-prepared for any unexpected
              fire hazards or disasters.
            </p>
          </div>
          <div className={classes.card}>
            <h4>Our Values</h4>
            <p>
              We prioritize safety first by ensuring that lives and properties
              are protected through comprehensive fire protection solutions and
              safety training programs. Our mission is to ensure that no one
              faces unnecessary fire hazards or accidents.
            </p>
          </div>
        </section>

        <section className={classes.whyContainer}>
          <motion.img
            src={whyus}
            alt=""
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
          />

          <motion.div
            className={classes.whyContent}
            variants={fadeIn("left", 0.3)}
            initial="hidden"
            whileInView="show"
          >
            <h3>Why Choose Crown Group for Fire Safety & Distance Education</h3>
            <p>
              Choosing the right fire safety service provider or educational
              platform can make a significant impact on saving lives and
              building careers. At Crown Group, we offer more than just fire
              safety services—we provide complete protection, professional
              training, and career growth opportunities.
            </p>

            <ul className={classes.list}>
              {whyChooseUsData.map((item) => (
                <li key={item.title}>
                  <div className={classes.title}>
                    <item.icon />
                    <span>{item.title}</span>
                  </div>

                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </section>
      </div>
    </>
  );
}
