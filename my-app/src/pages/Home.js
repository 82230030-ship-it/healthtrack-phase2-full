import React from "react";
import { Link } from "react-router-dom";
import heroImg from "../assets/herohealth.jpg";

function Home() {
  return (
    <div className="page-shell">
      <div className="home-hero">
        <div className="home-hero-text">
          <div className="hero-badges">
            <span className="hero-badge">Daily health tracking</span>
            <span className="hero-badge">Wellness overview</span>
          </div>

          <h1>Track Your Health, One Day at a Time</h1>

          <p>
            HealthTrack helps you monitor your daily activities, meals, water
            intake, and workouts in a simple and clear way.
          </p>

          <div className="hero-actions">
            <Link to="/dashboard" className="btn-primary">
              Open Dashboard
            </Link>
            <span className="btn-ghost">No account needed</span>
          </div>
        </div>

        <div className="home-hero-image">
          <img src={heroImg} alt="Healthy lifestyle" />
          <div className="hero-tag">Stay active • Stay consistent</div>
        </div>
      </div>
    </div>
  );
}

export default Home;
