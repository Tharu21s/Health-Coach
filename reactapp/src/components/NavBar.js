import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px 20px", borderBottom: "1px solid #ddd" }}>
      <h2>Health Coach Application</h2>
      <ul style={{ listStyle: "none", padding: 0, display: "flex", gap: 12 }}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/getAllCoaches">Health Coach Details</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
