// src/auth/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../authStyles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) return setMsg(data.message);

      localStorage.setItem("token", data.token);
      setMsg("Login Successful!");

      // Redirect to home after 1s
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      setMsg("Something went wrong. Try again!");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        <p className="msg">{msg}</p>

        <div className="small-text">
          <a href="/forgot-password">Forgot Password?</a> |{" "}
          <a href="/signup">Create Account</a>
        </div>
      </form>
    </div>
  );
}
