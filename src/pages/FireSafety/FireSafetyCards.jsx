import React from "react";
import FireTruckIcon from "@mui/icons-material/FireTruck";
import ConstructionIcon from "@mui/icons-material/Construction";
import EngineeringIcon from "@mui/icons-material/Engineering";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";

export default function FireSafetyCards() {
  return (
    <section className="courses">
      <h4>Our Safety Courses</h4>

      <div className="head">
        <h5>Eligibility : </h5>
        <div>
          <span>10th, 12th, Any Degree</span>
        </div>
      </div>

      <div className="cards">
        {/* Card 1 */}
        <div className="card">
          <FireTruckIcon sx={{ fontSize: "2.6rem" }} />
          <h5>Diploma in Fire and Safety Engineering</h5>
          <p>
            This course focuses on fire prevention, protection, and control
            methods. You will learn about fire risk assessments, handling
            fire-fighting equipment, emergency response, and legal regulations
            in fire safety. It prepares you for careers in industries, hospitals,
            fire stations, and emergency services.
          </p>
        </div>

        {/* Card 2 */}
        <div className="card">
          <ConstructionIcon sx={{ fontSize: "2.6rem" }} />
          <h5>Diploma in Industrial Safety Engineering</h5>
          <p>
            This course is designed to equip students with knowledge about 
            workplace safety, industrial hazards, safety audits, and risk
            management in various industries. It focuses on reducing workplace 
            accidents and ensuring a safe working environment.
          </p>
        </div>

        {/* Card 3 */}
        <div className="card">
          <EngineeringIcon sx={{ fontSize: "2.6rem" }} />
          <h5>Diploma in Construction Safety Engineering</h5>
          <p>
            This course specializes in construction site safety, ensuring the
            prevention of accidents, and implementing safety standards. You will
            learn about construction site audits, scaffolding safety, excavation
            safety, and site hazard management.
          </p>
        </div>

        {/* Card 4 */}
        <div className="card">
          <HealthAndSafetyIcon sx={{ fontSize: "2.6rem" }} />
          <h5>Diploma in Occupational Health and Safety</h5>
          <p>
            This course focuses on occupational health standards and practices
            that promote a safe working environment. It includes training on
            risk assessment, workplace safety compliance, first-aid response,
            and health and safety audits in industries.
          </p>
        </div>
      </div>
    </section>
  );
}
