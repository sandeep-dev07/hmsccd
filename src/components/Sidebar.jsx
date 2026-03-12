 import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const [role, setRole] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    setRole(currentUser ? currentUser.role : null);
  }, [location]);

  return (
    <aside className="menu">
      <h3>Menu</h3>
      <ul>

        {/* ===== PUBLIC ===== */}
        {!role && (
          <>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/about">About Hospital</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/departments">Departments</NavLink></li>
            <li><NavLink to="/doctors">Doctors</NavLink></li>
            <li><NavLink to="/testimonials">Testimonials</NavLink></li>

            <li><NavLink to="/contact">Contact</NavLink></li>
          </>
        )}

        {/* ===== ADMIN ===== */}
        {role === "ADMIN" && (
          <>
            <li><NavLink to="/admin">Dashboard</NavLink></li>
            <li><NavLink to="/admin/doctors">Manage Doctors</NavLink></li>
            <li><NavLink to="/admin/patients">Manage Patients</NavLink></li>
            <li><NavLink to="/admin/departments">Departments</NavLink></li>
            <li><NavLink to="/admin/reports">Reports</NavLink></li>
          </>
        )}

        {/* ===== DOCTOR ===== */}
        {role === "DOCTOR" && (
          <>
            <li><NavLink to="/doctor">Dashboard</NavLink></li>
            <li><NavLink to="/doctor/appointments">Appointments</NavLink></li>
            <li><NavLink to="/doctor/patients">Patients</NavLink></li>
            <li><NavLink to="/doctor/profile">Profile</NavLink></li>
          </>
        )}

        {/* ===== PATIENT ===== */}
        {role === "PATIENT" && (
          <>
            <li><NavLink to="/patient">Dashboard</NavLink></li>
            <li><NavLink to="/patient/book">Book Appointment</NavLink></li>
            <li><NavLink to="/patient/history">Medical History</NavLink></li>
            <li><NavLink to="/patient/profile">Profile</NavLink></li>
          </>
        )}

      </ul>
    </aside>
  );
};

export default Sidebar;
