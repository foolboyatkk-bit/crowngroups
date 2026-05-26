import React, { useState } from "react";
import Input from "./Input";
import classes from "../styles/css/contact.module.css";

export default function Form() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const resetForm = (form) => {
    form.reset();
    setError(null);
  };

  async function handleSubmit(e) {
    e.preventDefault();

    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd.entries());

    if (error != null) return;

    const message = `Hello, my name is ${data.name}. My phone number is ${data.phone}, and my email is ${data.email}.`;
    const encodedMessage = encodeURIComponent(message);

    const whatsappUrl = `https://wa.me/91${9042239302}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  }

  function handleChange(e) {
    const value = e.target.value;

    if (value.length < 10) {
      setError("Phone No should contain 10 digits");
    } else if (value.length >= 10) {
      setError(null);
    }
  }

  return (
    <div className={classes.contactForm}>
      <form onSubmit={handleSubmit}>
        <Input
          name="name"
          label="Name"
          placeholder="Enter your name"
          type="text"
          required
        />
        <div>
          <Input
            label="Contact No"
            placeholder="Enter your Number"
            type="number"
            name="phone"
            required={true}
            onChange={handleChange}
          />
          <p style={{ color: "red", fontSize: "15px" }}>{error}</p>
        </div>
        <Input
          label="Business Name"
          placeholder="Enter your Business"
          type="text"
          name="name_of_business"
          required={false}
        />
        <Input
          label="Email"
          placeholder="Enter your Email"
          type="email"
          name="email"
          required={true}
        />

        <div className={classes.submitButton}>
          <button
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: loading ? "gray" : "black",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}
