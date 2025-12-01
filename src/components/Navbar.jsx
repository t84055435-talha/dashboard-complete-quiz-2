// components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../styles/home.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="navbar-title">Bias Detection App</h1>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/trends">Trends</Link></li>
        <li><Link to="/about">About Us</Link></li>

        {/* AUTH LINKS */}
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/signup">Signup</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
