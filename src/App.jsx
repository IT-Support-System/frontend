
import React, { useState } from "react";

import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";

import "./App.css";

function App() {

  const [currentPage, setCurrentPage] = useState("login");

  return (
    <div>

      {currentPage === "login" ? (

        <Login
          onForgotPassword={() => setCurrentPage("forgot")}
        />

      ) : (

        <ForgotPassword
          onBackToLogin={() => setCurrentPage("login")}
        />

      )}

    </div>
  );
}

export default App;
