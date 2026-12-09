import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./formStyles.css";

function Login({ onLogin }) {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const API_URL = "http://localhost:8080";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
        localStorage.setItem("role", data.roles ? data.roles[0] : "ROLE_APPLICANT");
        localStorage.setItem("username", formData.username);

        onLogin(true);
        setMessage("Logged in successfully.");

        const role = localStorage.getItem("role");
        if (role === "ROLE_ADMIN") navigate("/getAllCoaches");
        else if (role === "ROLE_REVIEWER") navigate("/reviewDashboard");
        else navigate("/apply");
      }
      else {
        const text = await res.text();
        setMessage(text || "Login failed.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Login failed. Please try again.");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input name="username" value={formData.username} onChange={handleChange} required />
        </div>
        <div>
          <label>Password:</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required />
        </div>
        <button type="submit">Login</button>
      </form>
      {message && <p className={message.toLowerCase().includes("success") ? "success" : "error"}>{message}</p>}
      <div className="form-link">
        <p>Don't have an account? <a href="/register">Register</a></p>
      </div>
    </div>
  );
}

export default Login;
