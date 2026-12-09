import React, { useEffect, useState } from "react";
import "./DisplayHealthCoach.css";

function MyApplication() {
  const [application, setApplication] = useState(null);
  const [error, setError] = useState("");
  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    if (!token) {
      setError("Please login to view your application.");
      return;
    }

    fetch("http://localhost:8080/myApplication", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || "Failed to fetch your application.");
        }
        return res.json();
      })
      .then((data) => setApplication(data))
      .catch((err) => {
        setError(err.message);
        setApplication(null);
      });
  }, [token]);

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!application) {
    return <p>Loading your application...</p>;
  }

  return (
    <div className="coaches-container">
      <h2>Your Submitted Application</h2>
      <div className="coach-card">
        <p><strong>Name:</strong> {application.name}</p>
        <p><strong>Specialization:</strong> {application.specialization}</p>
        <p><strong>Certification:</strong> {application.certification}</p>
        <p><strong>Experience:</strong> {application.experience} years</p>
        <p><strong>Phone:</strong> {application.phoneNumber}</p>
        <p><strong>Status:</strong> {application.status || "Pending"}</p>
      </div>
    </div>
  );
}

export default MyApplication;
