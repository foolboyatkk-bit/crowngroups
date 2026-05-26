import React from "react";
import styles from "../../styles/css/home2.module.css";
import detailsImg from "../../assets/fire_safety/details-img1.jpg";
import AirportShuttleIcon from "@mui/icons-material/AirportShuttle";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/variant";

export default function HomeDetails() {
  return (
    <section className={styles.details_container}>
      <img className="images" src={detailsImg} alt="" />

      <motion.div className={styles.detail_content}>
        <h3 className="some">Fire and Safety Solutions Fire and Safety are paramount</h3>
        <div className={styles.details_para}>
          <p>
            Fire and Safety are paramount in safeguarding lives and properties.
            Every building, workplace, and home should be equipped with the
            necessary fire prevention and suppression systems to ensure a safe
            environment for all occupants. These systems are designed not only
            to protect physical assets but also to prevent loss of life during
            fire-related emergencies. Proper fire safety measures, when
            implemented correctly, can significantly reduce the impact of fires
            and save lives.
          </p>

          <p>
            The importance of fire safety training cannot be overstated.
            Ensuring that employees and residents know how to respond in an
            emergency can make a critical difference in how effectively they
            react to a fire outbreak. Training sessions, fire drills, and proper
            communication plans play an essential role in preparing everyone for
            emergency situations. Furthermore, businesses and property owners
            are required by law to maintain fire safety compliance, ensuring
            that all systems are up-to-date and functional.
          </p>
        </div>

      </motion.div>
    </section>
  );
}
