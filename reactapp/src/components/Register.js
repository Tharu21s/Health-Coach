import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./formStyles.css";

function Register({ onLogin }) {
  const [formData, setFormData] = useState({ username: "", password: "", role: "applicant" });
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const API_URL = "http://localhost:8080/auth"; // fixed base path

  const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({ ...prev, [name]: value }));
  console.log('Current form data:', { ...formData, [name]: value }); // Add this line
};

  const validate = () => {
    const errs = {};
    if (!formData.username.trim()) errs.username = "Username is required";
    if (!formData.password.trim()) errs.password = "Password is required";
    return errs;
  };

// ... (rest of the file)
const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    try {
//      const roleToAssign = "ROLE_" + formData.role.toUpperCase();

    const requestBody = {
      username: formData.username,
      password: formData.password,
      role: "ROLE_" + formData.role.toUpperCase()  // convert before sending
    };



      // Call register API
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody), // Send the new requestBody
      });
// ... (rest of the function)

      const text = await res.text();
      if (!res.ok) {
        setMessage(text || "Registration failed.");
        return;
      }

      // Auto-login after successful register
      const loginRes = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: formData.username, password: formData.password }),
      });

      if (loginRes.ok) {
        const data = await loginRes.json();

        // Save tokens + role
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);

        // Backend JWT has roles inside; assume first role
        if (data.roles) {
          localStorage.setItem("role", data.roles[0]);
        } else {
          localStorage.setItem("role", "ROLE_APPLICANT");
        }

        localStorage.setItem("username", formData.username);

        onLogin(true);
        setMessage("Registered successfully! Logged in.");

        // Redirect based on role
        const role = localStorage.getItem("role");
        if (role === "ROLE_ADMIN") navigate("/getAllCoaches");
        else if (role === "ROLE_REVIEWER") navigate("/reviewDashboard");
        else navigate("/apply");
      } else {
        setMessage("Registered, but login failed. Please login manually.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Registration failed. Please try again.");
    }
  };

  return (
    <div className="form-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
          {errors.username && <p className="error">{errors.username}</p>}
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {errors.password && <p className="error">{errors.password}</p>}
        </div>
        <div>
          <label>Role:</label>
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="applicant">Applicant</option>
            <option value="reviewer">Reviewer</option>
          </select>
        </div>
        <button type="submit">Register</button>
      </form>
      {message && (
        <p className={message.toLowerCase().includes("success") ? "success" : "error"}>
          {message}
        </p>
      )}
      <div className="form-link">
        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
