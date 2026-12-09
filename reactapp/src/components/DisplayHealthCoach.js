import React, { useEffect, useState } from "react";
import "./DisplayHealthCoach.css";

function DisplayHealthCoach() {
  const [coaches, setCoaches] = useState([]);
  const [error, setError] = useState("");
  const token = localStorage.getItem("accessToken");
  const role = localStorage.getItem("role"); // get role

  useEffect(() => {
    if (!token) {
      setError("Please login to view coaches.");
      return;
    }

    if (role !== "ROLE_ADMIN") {
      setError("Access denied. Only admins can view this page.");
      return;
    }

    const url = "http://localhost:8080/getAllCoaches";

    fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || "Failed to fetch coaches");
        }
        return res.json();
      })
      .then((data) => setCoaches(Array.isArray(data) ? data : []))
      .catch(() => {
        setError("Something went wrong. Please try again later.");
        setCoaches([]);
      });
  }, [token, role]);

  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="coaches-container">
      <h2 className="coaches-title">Submitted Health Coach Applications</h2>
      {coaches.length > 0 ? (
        <div className="coaches-grid">
          {coaches.map((coach, idx) => (
            <div key={idx} className="coach-card">
              <p><strong>Name:</strong> {coach.name}</p>
              <p><strong>Specialization:</strong> {coach.specialization}</p>
              <p><strong>Certification:</strong> {coach.certification}</p>
              <p><strong>Experience:</strong> {coach.experience} years</p>
              <p><strong>Phone:</strong> {coach.phoneNumber}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No coach applications found.</p>
      )}
    </div>
  );
}

export default DisplayHealthCoach;
