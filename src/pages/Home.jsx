import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      {/* ===== HERO SECTION ===== */}
      <div className="home-hero">
        <h2>Your Health, Our Commitment</h2>
        <p>
          Welcome to CityCare Multi-Specialty Hospital — a trusted healthcare
          destination providing advanced medical treatment, experienced
          specialists, and compassionate patient care under one roof.
        </p>

        <button
          className="feature-link"
          onClick={() => navigate("/contact")}
          style={{ marginTop: "15px" }}
        >
          Schedule an Appointment
        </button>
      </div>

      {/* ===== HOSPITAL HIGHLIGHTS ===== */}
      <div className="home-features">
        <div className="feature-card">
          <div className="icon">🩺</div>
          <h3>Expert Medical Team</h3>
          <p>
            Our highly qualified doctors and medical professionals deliver
            personalized treatment across multiple specialties.
          </p>
        </div>

        <div className="feature-card">
          <div className="icon">🏥</div>
          <h3>Modern Infrastructure</h3>
          <p>
            Equipped with advanced ICUs, operation theaters, and diagnostic
            laboratories to ensure accurate and effective treatment.
          </p>
        </div>

        <div className="feature-card">
          <div className="icon">⏰</div>
          <h3>24/7 Emergency Services</h3>
          <p>
            Round-the-clock emergency support with rapid response teams
            and fully equipped ambulances.
          </p>
        </div>
      </div>

      {/* ===== PATIENT SERVICES SECTION ===== */}
      <div className="home-features" style={{ marginTop: "40px" }}>
        <div className="feature-card">
          <div className="icon">📅</div>
          <h3>Easy Appointment Booking</h3>
          <p>
            Book consultations quickly through our simple and secure
            appointment request system.
          </p>

          <button
            className="feature-link"
            onClick={() => navigate("/contact")}
          >
            Book Now
          </button>
        </div>

        <div className="feature-card">
          <div className="icon">💊</div>
          <h3>Comprehensive Patient Care</h3>
          <p>
            From diagnosis to recovery, we provide pharmacy, laboratory,
            and follow-up services for complete healthcare support.
          </p>
        </div>

        <div className="feature-card">
          <div className="icon">🔒</div>
          <h3>Secure Digital Records</h3>
          <p>
            Patient data is securely maintained using digital health
            record systems ensuring privacy and accessibility.
          </p>
        </div>
      </div>

    </div>
  );
};

export default Home;
