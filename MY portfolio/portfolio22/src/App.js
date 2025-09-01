import React, { useState } from "react";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import AddCarPage from "./pages/AddCarPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import RegisterPage from "./components/RegisterPage";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const goHome = () => setCurrentPage("home");
  const goAddCar = () => setCurrentPage("add");
  const goForgotPassword = () => setCurrentPage("forgot");
  const goRegister = () => setCurrentPage("register"); // ახალი ფუნქცია

  return React.createElement(
    "div",
    { style: { fontFamily: "Arial, sans-serif", minHeight: "100vh", backgroundColor: "#f5f5f5" } },
    React.createElement(Header, { 
      onHomeClick: goHome, 
      onAddCarClick: goAddCar,
      onRegisterClick: goRegister // Registration button Header-ში
    }),
    React.createElement(
      "div",
      { style: { marginTop: "20px" } },
      currentPage === "home"
        ? React.createElement(HomePage)
        : currentPage === "add"
          ? React.createElement(AddCarPage, { onForgotPasswordClick: goForgotPassword })
          : currentPage === "forgot"
            ? React.createElement(ForgotPasswordPage)
            : React.createElement(RegisterPage) // აქ გამოჩნდება RegistrationPage
    )
  );
}

export default App;
