 import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔐 Prevent logged-in users from accessing login
  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      navigate("/");
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();

    // ===== ADMIN LOGIN =====
    if (email === "admin@gmail.com" && password === "admin") {
      const adminUser = {
        name: "Admin",
        email: "admin@gmail.com",
        role: "ADMIN"
      };

      localStorage.setItem("currentUser", JSON.stringify(adminUser));
      navigate("/admin");
      return;
    }

    // ===== NORMAL USERS =====
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid email or password");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    if (user.role === "DOCTOR") {
      navigate("/doctor");
    } else if (user.role === "PATIENT") {
      navigate("/patient");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <h2>Login</h2>

        <form className="auth-form" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <p className="switch-auth">
          Don’t have an account?
          <Link to="/signup"> Sign Up</Link>
        </p>

        {/* 🔙 Back to Home */}
        <p className="auth-back">
          <span onClick={() => navigate("/")}>
            ← Back to Home
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
