import React from "react";
import msImg from "../../assets/fire_safety/ms1.webp";

export default function DistanceMs() {
  return (
    <section className="ms-university">

      <div className="content">
        <h2>About Manonmaniam Sundaranar University CDE</h2>

        <p>
          The Distance Education Council can take up this initiative for
          developing Web Based Multimedia, Interactive e-Content repositories by
          pooling all the programmes developed by Distance Education
          Institutions (DEIs) attached to conventional Universities. The
          Directorate of Distance and Continuing Education of Manonmaniam
          Sundaranar University is offering various programmes with the mission
          of (i) to provide quality education for the rural and the unreached,
          (ii) to attain excellence in teaching, research and extension
          activities (iii) to imbibe, inculcate and promote human values so as
          to create a 'culture of lawfulness'. Based on the mission, the
          institute will fulfill the academic needs of the poor and weaker
          sections of the society. I appreciate and wishes the students of the
          programmes of the Directorate of Distance and Continuing Education,
          Manonmaniam Sundaranar University, Tirunelveli.
        </p>
      </div>

      <img src={msImg} alt="" />

    </section>
  );
}
