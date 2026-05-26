import React from "react";
import { Link } from "react-router-dom";
import styles from "../../styles/css/navbar.module.css";

export default function Dropdown({ item, isDropped }) {

  console.log(item);
  
  return (
    <div
      className={styles.dropdown}
      style={{ display: isDropped ? "flex" : "none" }}
    >
      <ul>
        {item.map((item) => (
          <li key={item.name}>
            <Link to={item.path}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
