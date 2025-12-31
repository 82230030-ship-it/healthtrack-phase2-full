
import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { HealthContext } from "../context/HealthContext";

function Navbar() {
  const { activityCount } = useContext(HealthContext);

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        <img src={logo} alt="HealthTrack logo" />
        <span>HealthTrack</span>
      </Link>

      
      <span className="navbar-activities">
        Activities: {activityCount}
      </span>

      <nav className="navbar-links">
        <NavLink to="/auth">Login</NavLink>

        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/features">Features</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
