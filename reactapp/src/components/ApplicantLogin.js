import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./auth.css";

function ApplicantLogin({ setIsLoggedIn, setRole }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // backend API call here
    setIsLoggedIn(true);
    setRole("ROLE_APPLICANT");
    navigate("/apply");
  };

  return (
    <div className="auth-container applicant">
      <div className="auth-box">
        <h2>Applicant Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default ApplicantLogin;
