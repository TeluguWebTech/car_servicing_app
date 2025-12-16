import React, { useState } from "react";
import Testimonials from "./Testimonials";
import Footer from "./Footer";

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    vehicleMake: "",
    serviceType: "",
    date: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:8080/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Failed to submit appointment");
      }

      const result = await response.json();
      setMessage("Appointment booked successfully!");

      // Reset form
      setFormData({
        fullName: "",
        phone: "",
        vehicleMake: "",
        serviceType: "",
        date: ""
      });
    } catch (error) {
      setMessage("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="form-page">
        <form className="appointment-card" onSubmit={handleSubmit}>
          <h2>Book Service Appointment</h2>
          <p className="subtitle">Quick & hassle-free vehicle service</p>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="vehicleMake"
            placeholder="Vehicle Make"
            value={formData.vehicleMake}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="serviceType"
            placeholder="Service Type"
            value={formData.serviceType}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Appointment"}
          </button>

          {message && <p className="form-message">{message}</p>}
        </form>
      </div>

      <Testimonials />
      <Footer />
    </>
  );
};

export default AppointmentForm;
