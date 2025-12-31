import React, { useState } from "react";
import axios from "axios";

const BASE = "http://localhost:5000/api/auth";

function Auth() {
  const [mode, setMode] = useState("login"); // login | signup
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (mode === "signup") {
        if (!form.name || !form.email || !form.password) {
          setMsg("Please fill all fields.");
          return;
        }

        const res = await axios.post(`${BASE}/signup`, {
          name: form.name,
          email: form.email,
          password: form.password,
        });

        setMsg(res.data.message || "Signed up. Now login.");
        setMode("login");
        return;
      }

      // login
      if (!form.email || !form.password) {
        setMsg("Email and password are required.");
        return;
      }

      const res = await axios.post(`${BASE}/login`, {
        email: form.email,
        password: form.password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      window.location.href = "/dashboard";
    } catch (err) {
      const serverMsg =
        err?.response?.data?.message ||
        err?.response?.data ||
        "Request failed.";
      setMsg(String(serverMsg));
    }
  };

  return (
    <div className="page-shell">
      <div className="page-header">
        <h2>{mode === "login" ? "Login" : "Sign Up"}</h2>
        <p>Access your HealthTrack dashboard securely.</p>
      </div>

      {/* أزرار واضحة لتبديل الوضع */}
      <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setMsg("");
          }}
        >
          Login
        </button>

        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setMsg("");
          }}
        >
          Sign Up
        </button>
      </div>

      <div style={{ maxWidth: 520 }}>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
          {mode === "signup" && (
            <>
              <label>Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Enter your name..."
                type="text"
              />
            </>
          )}

          <label>Email</label>
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="Enter email..."
            type="email"
          />

          <label>Password</label>
          <input
            name="password"
            value={form.password}
            onChange={onChange}
            placeholder="Enter password..."
            type="password"
          />

          <button type="submit">
            {mode === "login" ? "Login" : "Create Account"}
          </button>
        </form>

        {msg && <p style={{ marginTop: 10 }}>{msg}</p>}
      </div>
    </div>
  );
}

export default Auth;
