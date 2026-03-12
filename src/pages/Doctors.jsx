 import React from "react";
import { useNavigate } from "react-router-dom";

const Doctors = () => {
  const navigate = useNavigate();

  return (
    <div className="doctors">
      <h2>Meet Our Specialist Doctors</h2>

      <p className="doctor-intro">
        CityCare Multi-Specialty Hospital is proud to have a team of highly
        qualified and experienced medical professionals dedicated to providing
        exceptional healthcare services across multiple specialties.
      </p>

      <div className="doctor-grid">

        {/* CARDIOLOGIST */}
        <div className="doctor-card">
          <img src="/images/doctor1.jpg" alt="Dr. Rajesh Kumar" />
          <h3>Dr. Rajesh Kumar</h3>
          <p><strong>Specialization:</strong> Cardiology</p>
          <p><strong>Qualification:</strong> MBBS, MD (Cardiology)</p>
          <p><strong>Experience:</strong> 12+ Years</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* NEUROLOGIST */}
        <div className="doctor-card">
          <img src="/images/doctor2.jpg" alt="Dr. Anitha Sharma" />
          <h3>Dr. Anitha Sharma</h3>
          <p><strong>Specialization:</strong> Neurology</p>
          <p><strong>Qualification:</strong> MBBS, DM (Neurology)</p>
          <p><strong>Experience:</strong> 10+ Years</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* ORTHOPEDIC SURGEON */}
        <div className="doctor-card">
          <img src="/images/doctor3.jpg" alt="Dr. Vikram Singh" />
          <h3>Dr. Vikram Singh</h3>
          <p><strong>Specialization:</strong> Orthopedics</p>
          <p><strong>Qualification:</strong> MBBS, MS (Orthopedics)</p>
          <p><strong>Experience:</strong> 15+ Years</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* PEDIATRICIAN */}
        <div className="doctor-card">
          <img src="/images/doctor4.jpg" alt="Dr. Priya Reddy" />
          <h3>Dr. Priya Reddy</h3>
          <p><strong>Specialization:</strong> Pediatrics</p>
          <p><strong>Qualification:</strong> MBBS, MD (Pediatrics)</p>
          <p><strong>Experience:</strong> 9+ Years</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* GYNECOLOGIST */}
        <div className="doctor-card">
          <img src="/images/doctor6.jpg" alt="Dr. Kavitha Iyer" />
          <h3>Dr. Kavitha Iyer</h3>
          <p><strong>Specialization:</strong> Gynecology</p>
          <p><strong>Qualification:</strong> MBBS, MS (Gynecology)</p>
          <p><strong>Experience:</strong> 13+ Years</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* PULMONOLOGIST */}
        <div className="doctor-card">
          <img src="/images/doctor1.jpg" alt="Dr. Arjun Mehta" />
          <h3>Dr. Arjun Mehta</h3>
          <p><strong>Specialization:</strong> Pulmonology</p>
          <p><strong>Qualification:</strong> MBBS, MD (Pulmonology)</p>
          <p><strong>Experience:</strong> 11+ Years</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* HEMATOLOGIST */}
        <div className="doctor-card">
          <img src="/images/doctor1.jpg" alt="Dr. Sneha Kapoor" />
          <h3>Dr. Sneha Kapoor</h3>
          <p><strong>Specialization:</strong> Hematology</p>
          <p><strong>Qualification:</strong> MBBS, DM (Hematology)</p>
          <p><strong>Experience:</strong> 8+ Years</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* PSYCHIATRIST */}
        <div className="doctor-card">
          <img src="/images/doctor1.jpg" alt="Dr. Rahul Verma" />
          <h3>Dr. Rahul Verma</h3>
          <p><strong>Specialization:</strong> Psychiatry</p>
          <p><strong>Qualification:</strong> MBBS, MD (Psychiatry)</p>
          <p><strong>Experience:</strong> 14+ Years</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* PATHOLOGIST */}
        <div className="doctor-card">
          <img src="/images/doctor1.jpg" alt="Dr. Neha Sharma" />
          <h3>Dr. Neha Sharma</h3>
          <p><strong>Specialization:</strong> Pathology</p>
          <p><strong>Qualification:</strong> MBBS, MD (Pathology)</p>
          <p><strong>Experience:</strong> 7+ Years</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

      </div>
    </div>
  );
};

export default Doctors;
