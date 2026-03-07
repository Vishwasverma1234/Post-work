import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      login(res.data.token);
      navigate("/chat");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#EDE8E0",
      fontFamily: "'DM Sans', sans-serif",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        * { box-sizing: border-box; }

        .login-input {
          width: 100%;
          padding: 13px 16px;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 400;
          color: #1C1714;
          background: rgba(255,255,255,0.6);
          border: 1px solid #C8BFB5;
          border-radius: 8px;
          outline: none;
          transition: all 0.2s ease;
          backdrop-filter: blur(8px);
        }
        .login-input::placeholder { color: #A09589; }
        .login-input:hover { border-color: #9A8E84; background: rgba(255,255,255,0.75); }
        .login-input:focus {
          border-color: #B07D4E;
          background: rgba(255,255,255,0.9);
          box-shadow: 0 0 0 3px rgba(176,125,78,0.12);
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #1C1714, #2E2620);
          color: #F5EFE6;
          border: none;
          border-radius: 8px;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        }
        .submit-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #B07D4E, #C49060);
          box-shadow: 0 6px 20px rgba(176,125,78,0.35);
          transform: translateY(-1px);
        }
        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>

      {/* Background radial washes — same as HomePage */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        backgroundImage: `
          radial-gradient(ellipse at 20% 10%, rgba(176,125,78,0.12) 0%, transparent 55%),
          radial-gradient(ellipse at 85% 20%, rgba(107,94,168,0.07) 0%, transparent 45%),
          radial-gradient(ellipse at 60% 80%, rgba(78,125,120,0.08) 0%, transparent 50%)
        `,
      }} />

      {/* Grain overlay */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", opacity: 0.035,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: "180px",
      }} />

      {/* Card */}
      <div style={{
        position: "relative", zIndex: 1,
        width: "100%", maxWidth: "420px",
        margin: "0 20px",
        background: "linear-gradient(160deg, rgba(255,255,255,0.78) 0%, rgba(245,240,234,0.88) 100%)",
        border: "1px solid rgba(200,191,181,0.7)",
        borderRadius: "20px",
        padding: "48px 44px",
        boxShadow: "0 8px 48px rgba(0,0,0,0.09), inset 0 1px 0 rgba(255,255,255,0.9)",
        backdropFilter: "blur(20px)",
        animation: "fadeInUp 0.6s ease forwards",
      }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "36px" }}>
          <div style={{
            width: "32px", height: "32px",
            background: "linear-gradient(135deg, #1C1714, #2E2620)",
            borderRadius: "8px",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
            flexShrink: 0,
          }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="7" height="7" rx="1" fill="#C4A882"/>
              <rect x="14" y="3" width="7" height="7" rx="1" fill="#C4A882" opacity="0.45"/>
              <rect x="3" y="14" width="7" height="7" rx="1" fill="#C4A882" opacity="0.3"/>
              <rect x="14" y="14" width="7" height="7" rx="1" fill="#C4A882" opacity="0.7"/>
            </svg>
          </div>
          <span style={{
            fontSize: "20px", fontWeight: "700",
            fontFamily: "'Cormorant Garamond', serif",
            color: "#1C1714", letterSpacing: "0.2px",
          }}>
            Workfolio
          </span>
        </div>

        {/* Heading */}
        <div style={{ marginBottom: "32px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
            <div style={{ width: "20px", height: "2px", background: "#B07D4E", borderRadius: "1px" }} />
            <span style={{ fontSize: "10px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#B07D4E", fontWeight: "700" }}>
              Welcome Back
            </span>
          </div>
          <h1 style={{
            fontSize: "32px", fontWeight: "700",
            fontFamily: "'Cormorant Garamond', serif",
            color: "#1C1714", letterSpacing: "-0.8px", lineHeight: "1.1",
            margin: 0,
          }}>
            Sign in to your<br />
            <em style={{ fontStyle: "italic", color: "#B07D4E" }}>account</em>
          </h1>
        </div>

        {/* Error */}
        {error && (
          <div style={{
            background: "rgba(168,94,94,0.1)",
            border: "1px solid rgba(168,94,94,0.3)",
            borderRadius: "8px", padding: "11px 14px",
            marginBottom: "20px",
            display: "flex", alignItems: "center", gap: "8px",
            animation: "fadeIn 0.3s ease forwards",
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A85E5E" strokeWidth="2" flexShrink="0">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span style={{ fontSize: "13px", color: "#A85E5E", fontWeight: "500" }}>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={submit}>
          {/* Email */}
          <div style={{ marginBottom: "16px" }}>
            <label style={{
              display: "block", fontSize: "12px", fontWeight: "600",
              color: "#4A4039", letterSpacing: "0.5px", textTransform: "uppercase",
              marginBottom: "7px",
            }}>
              Email Address
            </label>
            <input
              className="login-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "7px" }}>
              <label style={{
                fontSize: "12px", fontWeight: "600",
                color: "#4A4039", letterSpacing: "0.5px", textTransform: "uppercase",
              }}>
                Password
              </label>
              <a href="#" style={{
                fontSize: "12px", color: "#B07D4E", textDecoration: "none",
                fontWeight: "500", transition: "color 0.2s",
              }}
                onMouseEnter={(e) => e.target.style.color = "#8A5D34"}
                onMouseLeave={(e) => e.target.style.color = "#B07D4E"}
              >
                Forgot password?
              </a>
            </div>
            <input
              className="login-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "24px 0" }}>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, #DDD5C8, transparent)" }} />
          <span style={{ fontSize: "11px", color: "#A09589", fontWeight: "500" }}>OR</span>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, #DDD5C8, transparent)" }} />
        </div>

        {/* Register link */}
        <p style={{ textAlign: "center", margin: 0, fontSize: "13px", color: "#6B6259" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{
            color: "#B07D4E", fontWeight: "600", textDecoration: "none",
            transition: "color 0.2s",
          }}
            onMouseEnter={(e) => e.target.style.color = "#8A5D34"}
            onMouseLeave={(e) => e.target.style.color = "#B07D4E"}
          >
            Create one free
          </Link>
        </p>

      </div>
    </div>
  );
}