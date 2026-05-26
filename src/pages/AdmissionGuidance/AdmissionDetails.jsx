import React from "react";
import guidance from "../../assets/fire_safety/guide.jpg";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/variant";
motion

export default function AdmissionDetails() {
  return (
    <>
      <section className="details">
        <img src={guidance} alt="" />

        <motion.div className="details-content" variants={fadeIn("left",0.3)} initial="hidden" whileInView="show">
          <h2>Guide you to best way</h2>
          <div className="para-container">
            <p>
              Admission & Guidance is promoted by M.Raj Kumar at Marthandam. We
              work hard to provide excellent customer service to all our
              clients.
            </p>
            <p>
              Welcome to Admission & Guidance, the best institute for Pharmacy
              and Diploma courses, Fire & Safety Engeering and all courses in
              Marthandam.
            </p>

            <p>
              At Admission & Guidance, we offer a range of courses that will
              equip you with the skills and knowledge you need to pursue a
              successful career in industry. Whether you want to become a lab
              technician, Pharmacy Assistant or anything in between, we have the
              right course for you.
            </p>
            <p>
              Our courses are designed to provide you with the best coaching and
              practical experience with high skilled trainers and high quality
              standardised study material and equipments.
            </p>
          </div>
        </motion.div>
      </section>

      <section className="courses">
        <h4>Our Courses</h4>

        <div className="section">
  <div className="color-bg">
    <h2>Medical Courses</h2>
    <p>
      M.B.B.S / M.D / M.S, <br />
      B.Pharma / M.Pharma, <br />
      B.A.M.S / B.H.M.S, <br />
      B.D.S / M.D.S
    </p>
  </div>
  <div className="color-bg">
    <h2>Engineering Courses</h2>
    <p>
      Polytechnic, <br />
      B.E / B.Tech, <br />
      M.E / M.Tech, <br />
      Engineering
    </p>
  </div>
  <div className="color-bg">
    <h2>Other Courses</h2>
    <p>
      D.Ed, <br />
      B.Ed / M.Ed, <br />
      MBA,  MCA, <br />
      Hotel Management
    </p>
  </div>
</div>

      </section>
    </>
  );
}
