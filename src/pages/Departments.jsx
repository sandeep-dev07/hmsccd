 import React from "react";
import { useNavigate } from "react-router-dom";

const Departments = () => {
  const navigate = useNavigate();

  return (
    <div className="departments">
      <h2>Our Medical Departments</h2>

      <p className="dept-intro">
        CityCare Multi-Specialty Hospital offers a wide range of specialized
        medical departments supported by advanced technology and experienced
        healthcare professionals to ensure comprehensive patient care.
      </p>

      <div className="dept-grid">

        {/* CARDIOLOGY */}
        <div className="dept-card">
          <img src="/images/cardiology.jpg" alt="Cardiology" />
          <h3>Cardiology</h3>
          <p>Comprehensive diagnosis and treatment of heart and vascular conditions.</p>
          <p><strong>Services:</strong> ECG, Echo, Angiography, Heart Surgery</p>
          <p><strong>Availability:</strong> Mon – Sat | Emergency 24/7</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* NEUROLOGY */}
        <div className="dept-card">
          <img src="/images/neurology.jpg" alt="Neurology" />
          <h3>Neurology</h3>
          <p>Expert care for brain and nervous system disorders.</p>
          <p><strong>Services:</strong> Stroke Care, EEG, Neuro Surgery</p>
          <p><strong>Availability:</strong> Mon – Fri</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* ORTHOPEDICS */}
        <div className="dept-card">
          <img src="/images/orthopedics.jpg" alt="Orthopedics" />
          <h3>Orthopedics</h3>
          <p>Specialized treatment for bone and joint conditions.</p>
          <p><strong>Services:</strong> Joint Replacement, Fracture Care</p>
          <p><strong>Availability:</strong> Mon – Sat</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* PEDIATRICS */}
        <div className="dept-card">
          <img src="/images/pediatrics.jpg" alt="Pediatrics" />
          <h3>Pediatrics</h3>
          <p>Complete healthcare services for infants and children.</p>
          <p><strong>Services:</strong> Vaccination, Child Monitoring</p>
          <p><strong>Availability:</strong> Mon – Sat | Emergency 24/7</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* GYNECOLOGY */}
        <div className="dept-card">
          <img src="/images/gynecology.jpg" alt="Gynecology" />
          <h3>Gynecology</h3>
          <p>Comprehensive women’s healthcare and maternity services.</p>
          <p><strong>Services:</strong> Prenatal Care, Delivery Services</p>
          <p><strong>Availability:</strong> Mon – Sat</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* RADIOLOGY */}
        <div className="dept-card">
          <img src="/images/radiology.jpg" alt="Radiology" />
          <h3>Radiology</h3>
          <p>Advanced imaging and diagnostic services.</p>
          <p><strong>Services:</strong> X-Ray, CT Scan, MRI, Ultrasound</p>
          <p><strong>Availability:</strong> Mon – Sat</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* PULMONOLOGY */}
        <div className="dept-card">
          <img
            src="https://www.pihealthcancerhospital.com/wp-content/uploads/2024/06/Pulmonology-pi-health-cancer-hospital.jpg.webp"
            alt="Pulmonology"
          />
          <h3>Pulmonology</h3>
          <p>Specialized care for respiratory and lung-related diseases.</p>
          <p><strong>Services:</strong> Asthma Care, COPD Treatment</p>
          <p><strong>Availability:</strong> Mon – Sat</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* HEMATOLOGY */}
        <div className="dept-card">
          <img
            src="https://cosmoshospital.co.in/wp-content/uploads/2023/06/hematology1.jpg"
            alt="Hematology"
          />
          <h3>Hematology</h3>
          <p>Diagnosis and treatment of blood-related disorders.</p>
          <p><strong>Services:</strong> Blood Tests, Bone Marrow Analysis</p>
          <p><strong>Availability:</strong> Mon – Fri</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* PSYCHIATRY */}
        <div className="dept-card">
          <img
            src="https://www.felixhospital.com/sites/default/files/2022-11/best-psychiatry-psychology-hospital-in-noida.jpg"
            alt="Psychiatry"
          />
          <h3>Psychiatry</h3>
          <p>Mental health support and psychological counseling services.</p>
          <p><strong>Services:</strong> Depression Care, Anxiety Treatment</p>
          <p><strong>Availability:</strong> Mon – Sat</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

        {/* PATHOLOGY */}
        <div className="dept-card">
          <img
            src="https://medical.rossu.edu/media/14581/pathology.jpg"
            alt="Pathology"
          />
          <h3>Pathology</h3>
          <p>Comprehensive laboratory services for accurate diagnosis.</p>
          <p><strong>Services:</strong> Blood Tests, Biopsy, Urine Analysis</p>
          <p><strong>Availability:</strong> Mon – Sat</p>
          <button className="feature-link" onClick={() => navigate("/contact")}>
            Book Appointment
          </button>
        </div>

      </div>
    </div>
  );
};

export default Departments;
