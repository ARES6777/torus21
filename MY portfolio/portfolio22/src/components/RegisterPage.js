import React, { useState } from "react";
import "../styles/style.css";

const Register = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    const required = ["firstName", "lastName", "mobile", "email", "password", "confirmPassword"];
    for (let field of required) {
      if (!formData[field]) {
        setMessage("გთხოვთ შეავსოთ ყველა ველი!");
        return;
      }
    }
    if (formData.password !== formData.confirmPassword) {
      setMessage("პაროლები ერთმანეთს არ ემთხვევა!");
      return;
    }

    // Save to localStorage (simple simulation)
    localStorage.setItem("user", JSON.stringify(formData));
    setMessage("რეგისტრაცია წარმატებით დასრულდა!");
    setTimeout(() => onSuccess(), 1000);
  };

  return React.createElement(
    "div",
    { className: "register-container" },

    // Form card
    React.createElement("div", { className: "register-card" },
      React.createElement("h2", { className: "register-title" }, "რეგისტრაცია"),

      React.createElement("div", { className: "social-buttons" },
        React.createElement("button", { className: "social-btn facebook" }, "Facebook"),
        React.createElement("button", { className: "social-btn google" }, "Google")
      ),

      React.createElement("form", { onSubmit: handleSubmit },

        React.createElement("input", {
          type: "text",
          name: "firstName",
          placeholder: "სახელი",
          value: formData.firstName,
          onChange: handleChange
        }),

        React.createElement("input", {
          type: "text",
          name: "lastName",
          placeholder: "გვარი",
          value: formData.lastName,
          onChange: handleChange
        }),

        React.createElement("input", {
          type: "text",
          name: "mobile",
          placeholder: "მობილური",
          value: formData.mobile,
          onChange: handleChange
        }),

        React.createElement("input", {
          type: "email",
          name: "email",
          placeholder: "ელფოსტა",
          value: formData.email,
          onChange: handleChange
        }),

        React.createElement("input", {
          type: "password",
          name: "password",
          placeholder: "პაროლი",
          value: formData.password,
          onChange: handleChange
        }),

        React.createElement("input", {
          type: "password",
          name: "confirmPassword",
          placeholder: "დაადასტურეთ პაროლი",
          value: formData.confirmPassword,
          onChange: handleChange
        }),

        React.createElement("button", { type: "submit", className: "register-btn" }, "რეგისტრაცია")
      ),

      message && React.createElement("p", { className: "register-message" }, message)
    )
  );
};

export default Register;
