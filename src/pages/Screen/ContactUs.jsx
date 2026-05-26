import React from "react";
import classes from "../../styles/css/contact.module.css";
import Form from "../../components/Form";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/variant";
import CallIcon from "@mui/icons-material/Call";

export default function ContactUs() {
  return (
    <>
      <motion.section className={classes.contactSection}>
        <div className={classes.wrapper}>
          <motion.div
            className={classes.contact}
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
          >
            <h1>Get in Touch</h1>

            <div className={classes.exam_center}>
              {/* <h3>Chennai Branch</h3> */}
              <p>No: 106, Sundar Nagar Extension,</p>
              <p>Varadharajapuram Near Toll Gate,</p>
              <p>Mudichur, Chennai -600 048.</p>

              <div className=" flex-col inline  mb-3!">
                <CallIcon />
                <span>90422 39302</span>
                <CallIcon />
                <span>75988 72257</span>
              </div>
            </div>
            <div className={classes["address-wrapper"]}>
              <div className="text">
                <div className={classes.address}>
                  <span>SMN Complex,</span>
                  <span>Gandhi Maithanam,</span>
                  <span>Marthandam,</span>
                  <span>KK Dist - 629165</span>
                  <span
                    style={{ display: "flex", alignItems: "center" }}
                    className="phone_address"
                  >
                    <CallIcon />
                    <span>90422 39302</span>
                  </span>
                  <div className="flex">
                    <CallIcon />
                    <span>75988 72257</span>
                  </div>
                </div>
              </div>
              <div>
                <div className={classes.address}>
                  <span>
                    Moderator Gnanadason <br /> Polytechnic College Campus
                  </span>
                  <span>Near Vadasery Bus Stand,</span>
                  <span>Nagercoil - 629 001.</span>
                  <span>Kanayakumari Dist.</span>
                  <span style={{ display: "flex", alignItems: "center" }}>
                    <CallIcon />
                    <span>75988 76637</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn("left", 0.3)}
            initial="hidden"
            whileInView="show"
          >
            <Form />
          </motion.div>
        </div>
      </motion.section>
      <div className={classes.map}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15791.835037051307!2d77.211811911956!3d8.306897300314754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0455112e2220db%3A0x34086e4a8817ce91!2sGandhi%20Maithaanam!5e0!3m2!1sen!2sin!4v1740117358643!5m2!1sen!2sin"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </>
  );
}
