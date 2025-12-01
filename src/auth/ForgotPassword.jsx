// src/auth/ForgotPassword.jsx
import { useState } from "react";
import "../authStyles/forgot.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleForgot = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    setMsg(data.message);
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleForgot}>
        <h2>Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Send Reset Email</button>

        <p className="msg">{msg}</p>

        <a className="link" href="/login">Back to Login</a>
      </form>
    </div>
  );
}
