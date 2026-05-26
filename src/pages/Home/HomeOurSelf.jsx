import React from "react";
import classes from "../../styles/css/home.module.css";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/variant";

export default function HomeOurSelf() {
  return (
    <motion.div
      className={classes.ourSelf}
      variants={fadeIn("down", 0.3)}
      initial="hidden"
      whileInView="show"
    >
      <h2>
        At Social Wing Digital Marketing Agency, we specialize in creating
        innovative strategies that elevate brands in the digital space
      </h2>
    </motion.div>
  );
}
