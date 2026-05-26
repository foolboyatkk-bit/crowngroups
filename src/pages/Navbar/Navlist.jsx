import React, { useState } from "react";
import Dropdown from "./Dropdown";
import { NavLink } from "react-router-dom";

export default function NavList({ item, color }) {
  const [IsDropped, setIsDropped] = useState(false);

  return (
    <li
      onMouseEnter={() => setIsDropped(true)}
      onMouseLeave={() => setIsDropped(false)}
    >
      {item.children ? (
        <span>{item.name}</span>
      ) : (
        <NavLink
          style={({ isActive }) => ({
            color: isActive ? "red" : "black",
            textDecoration: isActive ? "underline" : "none",
          })}
          to={item.path}
        >
          {item.name}
        </NavLink>
      )}

      {item.children && (
        <Dropdown
          color={color}
          key={item.name}
          item={item.children}
          isDropped={IsDropped}
        />
      )}
    </li>
  );
}
