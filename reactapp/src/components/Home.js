import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to the Health Coach Application</h1>
      <p>
        Join our community of skilled health coaches and help individuals improve
        their health and wellness!
      </p>
      <Link to="/apply">Become a Health Coach</Link>
    </div>
  );
}

export default Home;
