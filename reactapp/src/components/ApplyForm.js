import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ApplyForm.css";

function ApplyForm() {
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    certification: "",
    experience: "",
    phoneNumber: ""
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const API_URL = "http://localhost:8080";

  const token = localStorage.getItem("accessToken");
  const username = localStorage.getItem("username"); // Track applicant

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!token) {
      setMessage("Please login first.");
      return;
    }

    // Include username in request
    const payload = { ...formData, username };

    try {
      const res = await fetch(`${API_URL}/apply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setMessage("Application submitted successfully!");
        navigate("/myApplication"); // Redirect to track page
      } else {
        const text = await res.text();
        setMessage(text || "Failed to submit application.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="form-container">
      <h2>Health Coach Application</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div>
          <label>Specialization:</label>
          <input name="specialization" value={formData.specialization} onChange={handleChange} required />
        </div>
        <div>
          <label>Certification:</label>
          <input name="certification" value={formData.certification} onChange={handleChange} required />
        </div>
        <div>
          <label>Experience (years):</label>
          <input type="number" name="experience" value={formData.experience} onChange={handleChange} required />
        </div>
        <div>
          <label>Phone Number:</label>
          <input name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required />
        </div>
        <button type="submit">Submit</button>
      </form>
      {message && <p className={message.toLowerCase().includes("success") ? "success" : "error"}>{message}</p>}
    </div>
  );
}

export default ApplyForm;
