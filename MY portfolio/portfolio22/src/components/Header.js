import React from "react";

function Header(props) {
  const handleHomeClick = () => {
    if (props.onHomeClick) props.onHomeClick();
  };

  const handleAddCarClick = () => {
    if (props.onAddCarClick) props.onAddCarClick();
  };

  const handleRegisterClick = () => {
    if (props.onRegisterClick) props.onRegisterClick();
  };

  return React.createElement(
    "div",
    {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#111",
        color: "#fff"
      }
    },
    // მარცხენა ნაწილი - ARES Auto
    React.createElement(
      "div",
      { style: { cursor: "pointer", fontWeight: "bold", fontSize: "24px" }, onClick: handleHomeClick },
      "ARES Auto"
    ),
    // მარჯვენა ნაწილი - ღილაკები
    React.createElement(
      "div",
      { style: { display: "flex", gap: "10px" } },
      // + დაამატე მანქანა
      React.createElement(
        "button",
        {
          onClick: handleAddCarClick,
          style: {
            backgroundColor: "#ff4d4f",
            color: "#fff",
            border: "none",
            padding: "10px 15px",
            borderRadius: "5px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            fontWeight: "bold",
            fontSize: "16px"
          }
        },
        React.createElement("span", { style: { marginRight: "5px", fontSize: "18px" } }, "+"),
        "დაამატე მანქანა"
      ),
      // Register button
      React.createElement(
        "button",
        {
          onClick: handleRegisterClick,
          style: {
            backgroundColor: "#ff4d4f",
            color: "#fff",
            border: "none",
            padding: "10px 15px",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px"
          }
        },
        "რეგისტრაცია"
      )
    )
  );
}

export default Header;
