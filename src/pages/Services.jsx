import React from "react";

const Services = () => {
  return (
    <div className="services-page">

      <div className="services-hero">
        <h2>Our Medical Services</h2>
        <p>
          CityCare Multi-Specialty Hospital provides comprehensive,
          advanced, and patient-centered healthcare services designed
          to ensure safety, comfort, and clinical excellence.
        </p>
      </div>

      <div className="services-grid">

        <div className="service-card">
          <div className="service-icon">🚑</div>
          <h3>24/7 Emergency Care</h3>
          <p>
            Immediate medical attention with rapid response teams and
            fully equipped trauma units available round the clock.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">🏥</div>
          <h3>Intensive Care Unit (ICU)</h3>
          <p>
            Advanced critical care units with ventilators, cardiac
            monitoring, and specialized nursing staff.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">🧪</div>
          <h3>Diagnostic Laboratory</h3>
          <p>
            Fully automated lab services including blood tests,
            pathology, microbiology, and advanced diagnostics.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">💊</div>
          <h3>Pharmacy Services</h3>
          <p>
            24-hour in-house pharmacy providing genuine medicines
            and prescription support for patients.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">🩺</div>
          <h3>Specialist Consultations</h3>
          <p>
            Expert consultation across cardiology, neurology,
            orthopedics, pediatrics, and more.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">📦</div>
          <h3>Health Check Packages</h3>
          <p>
            Comprehensive preventive health screening packages
            tailored for all age groups.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Services;
