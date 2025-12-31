import React from "react";

function Features() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <h2>Features</h2>
        <p>Tools designed to help you build healthier daily habits.</p>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <h3>Daily Activity Tracking</h3>
          <p>
            Track your daily physical activities such as walking, workouts, and
            movement throughout the day.
          </p>
        </div>

        <div className="feature-card">
          <h3>Meal & Water Monitoring</h3>
          <p>
            Keep a record of your meals and water intake to maintain a balanced
            and healthy routine.
          </p>
        </div>

        <div className="feature-card">
          <h3>Progress Dashboard</h3>
          <p>
            View your weekly progress and stay motivated by tracking your
            consistency over time.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Features;
