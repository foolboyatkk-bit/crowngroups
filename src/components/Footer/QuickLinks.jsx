import React from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../../lib/constants";

export default function QuickLinks() {
  return (
    <div className="footerLinks">
      <h3>Quick Links</h3>
      <ul>
        {navLinks
          .filter((link) => link.path !== "services") 
          .map((link) => (
            <li key={link.path}>
              <Link to={link.path}>{link.name}</Link>
            </li>
          ))}
      </ul>
    </div>
  );
}
