import React from "react";

const Testimonials = () => {
  return (
    <div className="testimonials-page">
      <h2>Patient Testimonials</h2>

      <p className="testimonial-intro">
        At CityCare Multi-Specialty Hospital, patient satisfaction and quality
        care are our top priorities. Here’s what our patients say about their
        experience with us.
      </p>

      <div className="testimonial-grid">

        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <p>
            “The cardiology team provided exceptional care during my treatment.
            The doctors were highly professional and explained everything clearly.”
          </p>
          <h4>— Ramesh Kumar</h4>
        </div>

        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <p>
            “From admission to discharge, the staff ensured comfort and support.
            The hospital infrastructure is modern and well maintained.”
          </p>
          <h4>— Anitha Sharma</h4>
        </div>

        <div className="testimonial-card">
          <div className="stars">★★★★☆</div>
          <p>
            “The pediatric department handled my child’s treatment with care and
            compassion. Highly recommended.”
          </p>
          <h4>— Priya Reddy</h4>
        </div>

        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <p>
            “Emergency services were quick and efficient. The medical team saved
            my father’s life. Forever grateful.”
          </p>
          <h4>— Vikram Singh</h4>
        </div>

      </div>
    </div>
  );
};

export default Testimonials;
