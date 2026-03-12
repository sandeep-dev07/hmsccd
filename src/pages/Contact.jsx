 import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    subject: "Appointment Request",
    message: "",
    appointment: true,
    date: ""
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your request has been submitted successfully.");
    console.log(formData);
  };

  return (
    <div className="contact">
      <h2>Contact & Appointment Services</h2>

      <p className="contact-intro">
        CityCare Multi-Specialty Hospital is committed to providing seamless
        communication and easy access to healthcare services. Whether you need
        medical consultation, appointment booking, or general information,
        our support team is here to assist you.
      </p>

      <div className="contact-grid">

        {/* ===== CONTACT INFORMATION ===== */}
        <div className="contact-info">
          <h3>Hospital Address</h3>
          <p>
            CityCare Multi-Specialty Hospital<br />
            123 Health Avenue,<br />
            Hyderabad, Telangana – 500001
          </p>

          <h3>Emergency & Ambulance</h3>
          <p>24/7 Emergency Helpline: +91 108</p>
          <p>Ambulance Service: +91 98765 00000</p>

          <h3>General Enquiries</h3>
          <p>Phone: +91 98765 43210</p>
          <p>Email: support@citycarehospital.in</p>

          <h3>Working Hours</h3>
          <p>
            Monday – Saturday: 8:00 AM – 8:00 PM<br />
            Emergency Services: Available 24/7
          </p>

          <h3>Patient Support</h3>
          <p>
            Our patient care team ensures smooth appointment scheduling,
            billing assistance, and post-treatment support.
          </p>
        </div>

        {/* ===== APPOINTMENT FORM ===== */}
        <div className="contact-form">
          <h3>Request an Appointment</h3>

          <p style={{ marginBottom: "12px", color: "#555" }}>
            Please fill in the details below to book a consultation with our
            medical specialists. Our team will confirm your appointment shortly.
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Contact Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="Pediatrics">Pediatrics</option>
              <option value="Gynecology">Gynecology</option>
            </select>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Describe your concern or additional details"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Submit Appointment Request
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
