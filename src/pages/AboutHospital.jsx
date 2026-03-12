 import React from "react";

const AboutHospital = () => {
  return (
    <div className="about-hospital">
      <h2>About CityCare Multi-Specialty Hospital</h2>

      {/* Hospital Image */}
      <img
        src="/images/hospital.png"
        alt="Hospital Building"
        className="about-img"
      />

      <p className="intro">
        CityCare Multi-Specialty Hospital is a premier healthcare institution
        dedicated to delivering comprehensive, patient-centered medical services.
        With modern infrastructure, advanced technology, and a highly skilled
        medical team, we strive to provide safe, efficient, and compassionate care
        to every individual who walks through our doors.
      </p>

      {/* ===== CORE SERVICES ===== */}
      <h3>Our Core Healthcare Services</h3>
      <ul className="services-list">
        <li>
          <strong>Outpatient & Inpatient Care:</strong> Fully equipped wards,
          ICUs, and specialized recovery units.
        </li>
        <li>
          <strong>Specialist Consultation:</strong> Access to experienced
          cardiologists, neurologists, orthopedic surgeons, pediatricians,
          and other specialists.
        </li>
        <li>
          <strong>24/7 Emergency & Trauma Care:</strong> Immediate medical
          attention with rapid response teams and ambulance services.
        </li>
        <li>
          <strong>Advanced Diagnostics:</strong> MRI, CT scan, digital X-ray,
          ultrasound, laboratory, and pathology services.
        </li>
        <li>
          <strong>Surgical Excellence:</strong> Modern operation theaters with
          minimally invasive procedures and post-operative care.
        </li>
        <li>
          <strong>Digital Health Records:</strong> Secure electronic patient
          information management system ensuring privacy and accuracy.
        </li>
      </ul>

      {/* ===== HOSPITAL STATISTICS ===== */}
      <h3>Hospital at a Glance</h3>
      <ul className="services-list">
        <li>250+ Bed Multi-Specialty Facility</li>
        <li>40+ Experienced Specialist Doctors</li>
        <li>10+ Advanced Operation Theaters</li>
        <li>Modern ICU & Critical Care Units</li>
        <li>24/7 Emergency & Ambulance Services</li>
        <li>Thousands of Successful Surgeries Performed</li>
      </ul>

      {/* ===== MEDICAL TEAM ===== */}
      <h3>Our Dedicated Medical Team</h3>

      <img
        src="/images/doctors.png"
        alt="Doctors Team"
        className="about-img"
      />

      <p>
        Our team of highly qualified doctors, nurses, and healthcare
        professionals work collaboratively to deliver personalized treatment
        plans tailored to each patient’s needs. Continuous medical education
        and adherence to global healthcare standards ensure excellence in
        clinical outcomes.
      </p>

      {/* ===== TECHNOLOGY ===== */}
      <h3>Advanced Medical Technology</h3>

      <img
        src="/images/technology.png"
        alt="Medical Technology"
        className="about-img"
      />

      <p>
        CityCare Hospital is equipped with state-of-the-art medical equipment,
        digital monitoring systems, and minimally invasive surgical tools.
        Our investment in modern healthcare technology enables accurate
        diagnosis, faster recovery, and improved patient safety.
      </p>

      {/* ===== QUALITY & ACCREDITATION ===== */}
      <h3>Quality & Patient Safety</h3>
      <p>
        We follow strict clinical protocols and international healthcare
        guidelines to ensure patient safety at every stage of treatment.
        Our hospital maintains high standards of hygiene, infection control,
        and ethical medical practices.
      </p>

      {/* ===== COMMUNITY OUTREACH ===== */}
      <h3>Community Commitment</h3>
      <p>
        Beyond hospital walls, we actively participate in health awareness
        programs, free medical camps, vaccination drives, and community
        outreach initiatives to promote preventive healthcare and well-being.
      </p>

      {/* ===== MISSION ===== */}
      <h3>Our Mission</h3>
      <p>
        To provide accessible, affordable, and high-quality healthcare services
        while maintaining compassion, integrity, and clinical excellence in
        every patient interaction.
      </p>

      {/* ===== VISION ===== */}
      <h3>Our Vision</h3>
      <p>
        To become a trusted leader in healthcare innovation, recognized for
        outstanding medical outcomes, patient satisfaction, and continuous
        improvement in healthcare delivery.
      </p>

      {/* ===== CORE VALUES ===== */}
      <h3>Our Core Values</h3>
      <ul className="services-list">
        <li><strong>Compassion:</strong> Caring for patients with empathy and respect.</li>
        <li><strong>Excellence:</strong> Striving for the highest medical standards.</li>
        <li><strong>Integrity:</strong> Transparency and ethical healthcare practices.</li>
        <li><strong>Innovation:</strong> Continuous advancement through modern technology.</li>
        <li><strong>Commitment:</strong> Dedicated to improving community health.</li>
      </ul>
    </div>
  );
};

export default AboutHospital;
