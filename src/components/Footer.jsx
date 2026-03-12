import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div>
        © {new Date().getFullYear()} CityCare Multi-Specialty Hospital
      </div>
      <div style={{ marginTop: "4px", fontSize: "13px" }}>
        Compassion • Care • Commitment
      </div>
    </footer>
  );
};

export default Footer;
