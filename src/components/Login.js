import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api";
import "../App.css";


const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);

      localStorage.setItem("username", res.data.user.username);

      alert("Login successful!");
      navigate("/feed");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h2>Login / Register</h2>
        <p>Ready to play and earn?</p>
      </div>

      <div className="auth-card">
        <h3>Login</h3>

        <form onSubmit={handleSubmit}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button className="auth-btn">Login</button>
        </form>

        <p className="switch-text">
          Don’t have an account?
          <span onClick={() => navigate("/signup")}> Register</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
