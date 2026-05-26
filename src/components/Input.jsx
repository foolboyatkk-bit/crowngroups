import React from "react";

export default function Input({
  label,
  placeholder = "Enter your text",
  type = "text",
  name,
  required = false,
  onChange,
}) {
  return (
    <div className="inputContainer">
      <label htmlFor={name} style={{ color: "black" }}>
        {label}
      </label>
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        name={name}
        required={required ? true : false}
        onChange={onChange}
      />
    </div>
  );
}
