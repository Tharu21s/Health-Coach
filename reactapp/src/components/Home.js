import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to HealthCoach Pro</h1>
        <p>
          Review and manage health coach applications with ease.
          Verify details, approve candidates, and keep track of submissions in one place.
        </p>
        <Link to="/apply">Become a Health Coach</Link>
      </div>

      {/* Features Section */}
      <div className="features">
        <div className="feature-card">
          <h3>Expert Guidance</h3>
          <p>Learn from experienced health coaches and provide quality advice.</p>
        </div>
        <div className="feature-card">
          <h3>Seamless Application</h3>
          <p>Apply easily and track your health coach application in real-time.</p>
        </div>
        <div className="feature-card">
          <h3>Community Support</h3>
          <p>Join a community of professionals and grow your network.</p>
        </div>
        <div className="feature-card">
          <h3>Secure Platform</h3>
          <p>We use advanced security measures to protect your personal data.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
