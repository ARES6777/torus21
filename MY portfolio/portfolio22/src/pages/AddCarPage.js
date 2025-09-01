// src/pages/AddCarPage.js
import React, { useState } from "react";

function AddCarPage(props) {
  const [remember, setRemember] = useState(false);

  const handleRememberChange = () => setRemember(!remember);

  return React.createElement(
    "div",
    { style: { maxWidth: "400px", margin: "50px auto", padding: "20px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" } },

    // სათაური
    React.createElement("h2", { style: { textAlign: "center", marginBottom: "20px" } }, "ავტორიზაცია"),

    // Social Buttons
    React.createElement(
      "div",
      { style: { display: "flex", justifyContent: "space-between", marginBottom: "20px" } },
      React.createElement(
        "button",
        { style: { flex: 1, marginRight: "10px", padding: "10px", backgroundColor: "#3b5998", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" } },
        "Facebook"
      ),
      React.createElement(
        "button",
        { style: { flex: 1, padding: "10px", backgroundColor: "#db4437", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" } },
        "Google"
      )
    ),

    // Email / Username
    React.createElement("input", { type: "text", placeholder: "ელფოსტა ან სახელი", style: { width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" } }),

    // Password
    React.createElement("input", { type: "password", placeholder: "პაროლი", style: { width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" } }),

    // Remember + Forgot password
    React.createElement(
      "div",
      { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" } },
      React.createElement(
        "label",
        { style: { display: "flex", alignItems: "center", cursor: "pointer" } },
        React.createElement("input", { type: "checkbox", checked: remember, onChange: handleRememberChange, style: { marginRight: "5px" } }),
        "დამიმახსოვრე"
      ),
      React.createElement(
        "a",
        {
          href: "#",
          onClick: () => {
            if (props.onForgotPasswordClick) props.onForgotPasswordClick();
          },
          style: { color: "#1890ff", textDecoration: "none" }
        },
        "დაგავიწყდა პაროლი?"
      )
    ),

    // Login Button
    React.createElement(
      "button",
      { style: { width: "100%", padding: "10px", backgroundColor: "#1890ff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", marginBottom: "10px" } },
      "შესვლა"
    ),

    // Registration hint
    React.createElement(
      "div",
      { style: { textAlign: "center" } },
      "არ ხართ დარეგისტრირებული? ",
      React.createElement(
        "a",
        { href: "#", style: { color: "#ff4d4f", textDecoration: "none", fontWeight: "bold" } },
        "რეგისტრაცია"
      )
    )
  );
}

export default AddCarPage;
