import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./NavBar.css";

function Navbar({ isLoggedIn, setIsLoggedIn, role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>

      {isLoggedIn && role !== "ROLE_ADMIN" && <Link to="/apply">Apply</Link>}
      {isLoggedIn && role !== "ROLE_ADMIN" && <Link to="/myApplication">My Application</Link>}
      {isLoggedIn && role === "ROLE_ADMIN" && <Link to="/getAllCoaches">All Coaches</Link>}

      {!isLoggedIn && <Link to="/login">Login</Link>}
      {!isLoggedIn && <Link to="/register">Register</Link>}
      {isLoggedIn && <button onClick={handleLogout}>Logout</button>}
    </nav>
  );
}

export default Navbar;
