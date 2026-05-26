import React from "react";
import classes from "../../styles/css/home.module.css";
import { motion } from "framer-motion";

export default function Post({ image, reverse }) {
  const [image1, image2] = image;

  const styleReverse = reverse ? "row-reverse" : "row";

  return (
    <div
      className={`${classes.post} ${
        reverse ? classes.RowreversePortfolio : classes.row
      }`}
      style={{ flexDirection: styleReverse }}
    >
      <motion.img
        src={image1}
        alt=""
        whileInView={{ scale: 1 }}
        initial={{ scale: 0.6 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        loading="lazy"
      />
      <motion.img
        src={image2}
        alt=""
        whileInView={{ scale: 1 }}
        initial={{ scale: 0.6 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        loading="lazy"
      />
    </div>
  );
}
