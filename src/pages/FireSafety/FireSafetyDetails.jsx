import React from "react";
import detailsImg from "../../assets/fire_safety/precautions.jpg";
import Button from "../../components/Button";

export default function FireSafetyDetails() {
  return (
    <section className="details">
      <img src={detailsImg} alt="" />

      <div className="content">
        <h4>Details of fire and safety</h4>

        <div className="para-container">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum odio
            maxime provident ducimus, laboriosam debitis voluptates accusantium
            culpa libero nulla ratione expedita in optio asperiores aspernatur
            repudiandae. Vero, impedit autem! culpa libero nulla ratione
            expedita in optio asperiores aspernatur repudiandae. Vero, impedit
            autem!
          </p>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Saepe
            aspernatur libero, quod eligendi doloremque nisi reprehenderit nam
            ad eum possimus quos fugiat rerum deleniti eius odit cupiditate,
            unde velit ipsum? ad eum possimus quos fugiat rerum deleniti eius
            odit cupiditate, unde velit ipsum?
          </p>
        </div>
        <Button>Get Started</Button>
      </div>
    </section>
  );
}
