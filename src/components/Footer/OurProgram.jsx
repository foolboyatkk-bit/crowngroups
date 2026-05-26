import React from "react";
import { navLinks } from "../../lib/constants";
import { Link } from "react-router-dom";

export default function OurProgram() {

let links =navLinks.filter(item=>item.path==="services")

if (!links[0].children.some(child => child.name === "Fire & Safety")) {
  links[0].children.push({ name: "Fire & Safety", path: "fire-safety" });
}


  return (
    <div className="footerProgram">
      <h3 style={{fontSize:"1.3rem"}}>Our Programs</h3>

      <ul style={{ gap: "1rem", display: "grid" }}>
       {links[0].children.map(item=>(
        <li key={item.name}>
          <Link to={item.path}>{item.name}</Link>
        </li>
       ))}
      </ul>
    </div>
  );
}
