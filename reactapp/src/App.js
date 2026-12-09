import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import ApplyForm from "./components/ApplyForm";
import DisplayHealthCoach from "./components/DisplayHealthCoach";
import Login from "./components/Login";
import Register from "./components/Register";
import MyApplication from "./components/MyApplication";
import TrackApplication from "./components/TrackApplication";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("accessToken"));
  const [role, setRole] = useState(localStorage.getItem("role") || "");

  useEffect(() => {
    setRole(localStorage.getItem("role") || "");
  }, [isLoggedIn]);

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} role={role} />
      <main style={{ padding: 20 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={setIsLoggedIn} />} />
          <Route path="/register" element={<Register onLogin={setIsLoggedIn} />} />
          <Route
            path="/myApplication"
            element={isLoggedIn ? <MyApplication /> : <Navigate to="/login" replace />}
          />

          {/* Only Applicants can Apply */}
          <Route
            path="/apply"
            element={isLoggedIn && role !== "ROLE_ADMIN" ? <ApplyForm /> : <Navigate to="/login" replace />}
          />

          {/* Only Admin can view all coaches */}
          <Route
            path="/getAllCoaches"
            element={isLoggedIn && role === "ROLE_ADMIN" ? <DisplayHealthCoach /> : <Navigate to="/login" replace />}
          />

          {/* Applicant can track their own application */}
          <Route
            path="/myApplication"
            element={isLoggedIn && role !== "ROLE_ADMIN" ? <TrackApplication /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
