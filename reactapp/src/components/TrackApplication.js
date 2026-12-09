import React, { useEffect, useState } from "react";

function TrackApplication() {
  const [application, setApplication] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const username = localStorage.getItem("username"); // store username on login/register
    if (!username) {
      setError("No user info found.");
      return;
    }

    fetch(`http://localhost:8080/myApplication?username=${username}`)
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || "Failed to fetch application");
        }
        return res.json();
      })
      .then((data) => setApplication(data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="error-message">{error}</p>;
  if (!application) return <p>Loading your application...</p>;

  return (
    <div className="application-card">
      <h2>My Health Coach Application</h2>
      <p><strong>Name:</strong> {application.name}</p>
      <p><strong>Specialization:</strong> {application.specialization}</p>
      <p><strong>Certification:</strong> {application.certification}</p>
      <p><strong>Experience:</strong> {application.experience} years</p>
      <p><strong>Phone:</strong> {application.phoneNumber}</p>
    </div>
  );
}

export default TrackApplication;
