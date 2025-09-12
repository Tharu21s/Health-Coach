import React, { useEffect, useState } from "react";

function DisplayHealthCoach() {
  const [coaches, setCoaches] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    // Use full URL in browser environment; tests mock global.fetch so either is ok.
    const url = process.env.REACT_APP_API_URL ? `${process.env.REACT_APP_API_URL}/getAllCoaches` : "/getAllCoaches";

    fetch(url, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch coaches");
        return res.json();
      })
      .then((data) => setCoaches(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error(err);
        setCoaches([]);
        setError("Unable to fetch data");
      });
  }, []);

  return (
    <div>
      <h2>Submitted Health Coach Applications</h2>
      {error && <p>{error}</p>}
      {coaches.map((coach, idx) => (
        <div key={idx} style={{ border: "1px solid #eee", padding: 8, marginBottom: 8 }}>
          <p>{coach.name}</p>
          <p>{coach.specialization}</p>
          <p>{coach.certification}</p>
          <p>{coach.experience}</p>
          <p>{coach.phoneNumber}</p>
        </div>
      ))}
    </div>
  );
}

export default DisplayHealthCoach;
