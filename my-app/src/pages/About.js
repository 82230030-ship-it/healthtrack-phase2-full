import React from "react";
import aboutImg from "../assets/about.png";

function About() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <h2>About HealthTrack</h2>
        <p>Your wellness companion for daily habits.</p>
      </div>

      <div className="about-layout">
        <div className="about-text">
          <p>
            HealthTrack is a health tracking application designed to help users
            monitor their daily habits and improve their overall wellness. It
            allows users to keep track of activities, meals, and exercise in a
            simple and organized way.
          </p>
          <p>
            The app focuses on building healthy routines by giving users a clear
            view of their daily progress and encouraging consistency over time.
            Everything is designed to be easy to use and visually clean.
          </p>

          <div className="about-highlights">
            <span>Track daily habits</span>
            <span>Easy to use design</span>
            <span>See your progress</span>
            <span>Built for healthy living</span>
          </div>
        </div>

        <div className="about-visual">
          <img src={aboutImg} alt="Healthy lifestyle" />
        </div>
      </div>
    </div>
  );
}

export default About;
