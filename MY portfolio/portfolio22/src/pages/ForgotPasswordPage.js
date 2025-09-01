// src/pages/ForgotPasswordPage.js
import React, { useState } from "react";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const handleReset = () => {
    if(email.trim() === "") {
      alert("გთხოვთ ჩაწეროთ ელფოსტა");
      return;
    }
    alert(`პაროლის აღდგენა იგზავნება: ${email}`);
  };

  return React.createElement(
    "div",
    { style: { maxWidth: "400px", margin: "50px auto", padding: "20px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" } },
    
    // სათაური
    React.createElement("h2", { style: { textAlign: "center", marginBottom: "20px" } }, "პაროლის აღდგენა"),
    
    // ელფოსტა
    React.createElement("input", {
      type: "email",
      placeholder: "ელფოსტა",
      value: email,
      onChange: (e) => setEmail(e.target.value),
      style: { width: "100%", padding: "10px", marginBottom: "20px", borderRadius: "5px", border: "1px solid #ccc" }
    }),

    // აღდგენა ღილაკი
    React.createElement(
      "button",
      {
        onClick: handleReset,
        style: { width: "100%", padding: "10px", backgroundColor: "#1890ff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }
      },
      "აღდგენა"
    )
  );
}

export default ForgotPasswordPage;
