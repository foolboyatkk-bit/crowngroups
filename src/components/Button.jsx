import React from "react";

export default function Button({ children, type }) {
  return (
    <button className="button-yellow" type={type}>
      {children}
    </button>
  );
}
