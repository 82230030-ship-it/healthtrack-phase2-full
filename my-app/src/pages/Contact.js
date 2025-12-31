
import React, { useState } from "react";


function Contact() {
  const [formData, setFormData] = useState({
    fname: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fname || !formData.email || !formData.message) {
      alert("Please fill all fields before sending.");
      return;
    }

    
    alert("Thank you for your message! (Demo only)");

    setFormData({
      fname: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="page-shell">
      <div className="contact">
        <div className="leftSide" />

        <div className="rightSide">
          <h1>Contact Us</h1>
          <p className="contact-subtitle">
            If you have any questions about HealthTrack or suggestions to
            improve it, feel free to send us a message.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="fname">Full Name</label>
            <input
              name="fname"
              placeholder="Enter full name..."
              type="text"
              value={formData.fname}
              onChange={handleChange}
            />

            <label htmlFor="email">Email</label>
            <input
              name="email"
              placeholder="Enter email..."
              type="email"
              value={formData.email}
              onChange={handleChange}
            />

            <label htmlFor="message">Message</label>
            <textarea
              name="message"
              rows="6"
              placeholder="Enter message..."
              value={formData.message}
              onChange={handleChange}
            />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
