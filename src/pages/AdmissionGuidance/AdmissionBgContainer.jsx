import React from "react";
import SchoolIcon from "@mui/icons-material/School";
import SafetyDividerIcon from "@mui/icons-material/SafetyDivider";
import EngineeringIcon from "@mui/icons-material/Engineering";
import WorkIcon from "@mui/icons-material/Work";

export default function AdmissionBgContainer() {
  return (
    <section className="bg-container">
      <div className="card">
        <SchoolIcon sx={{ fontSize: "3rem" }} />
        <h3>Expert Training Programs</h3>
        <p>
          Our academy provides top-tier training in fire and safety, ensuring
          students gain in-depth theoretical and practical knowledge to handle
          real-world scenarios efficiently.
        </p>
      </div>
      <div className="card">
        <SafetyDividerIcon sx={{ fontSize: "3rem" }} />
        <h3>Certified Fire & Safety Courses</h3>
        <p>
          Get certified in internationally recognized fire and safety programs,
          covering risk assessment, emergency response, disaster management, and
          workplace safety regulations.
        </p>
      </div>
      <div className="card">
        <EngineeringIcon sx={{ fontSize: "3rem" }} />
        <h3>Hands-on Practical Training</h3>
        <p>
          Engage in real-life simulations, fire drills, and industrial safety
          training, giving you the confidence and expertise needed to manage
          safety in high-risk environments.
        </p>
      </div>
      <div className="card">
        <WorkIcon sx={{ fontSize: "3rem" }} />
        <h3>Guaranteed Job Assistance</h3>
        <p>
          Our job placement programs connect students with top companies in fire
          and safety, providing career opportunities in industries like
          construction, oil & gas, and manufacturing.
        </p>
      </div>
    </section>
  );
}
