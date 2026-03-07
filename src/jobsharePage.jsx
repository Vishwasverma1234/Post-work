import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const FloatingOrb = ({ style }) => (
  <div
    style={{
      position: "absolute",
      borderRadius: "50%",
      filter: "blur(80px)",
      opacity: 0.15,
      pointerEvents: "none",
      ...style,
    }}
  />
);

function JobSharePage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [category, setCategory] = useState("");
  const [focused, setFocused] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const categories = ["Digital Art", "Photography", "Animation", "Product Design", "Typography", "3D Art", "Other"];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !budget || !category) {
      alert("Please fill all fields");
      return;
    }
    const newJob = { id: Date.now(), title, description, budget, category };
    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    localStorage.setItem("jobs", JSON.stringify([...jobs, newJob]));
    setSubmitted(true);
    setTimeout(() => navigate("/works"), 1800);
  };

  const inputStyle = (field) => ({
    width: "100%",
    background: focused === field ? "rgba(78,205,196,0.07)" : "rgba(255,255,255,0.04)",
    border: `1px solid ${focused === field ? "#4ECDC4" : "rgba(255,255,255,0.1)"}`,
    borderRadius: "14px",
    padding: "14px 18px",
    color: "#fff",
    fontSize: "14px",
    fontFamily: "'Space Mono', monospace",
    outline: "none",
    transition: "all 0.3s ease",
    boxShadow: focused === field ? "0 0 0 3px rgba(78,205,196,0.12)" : "none",
    boxSizing: "border-box",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a12",
        color: "#fff",
        fontFamily: "'Space Mono', monospace",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Space+Mono:wght@400;700&display=swap');

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes floatOrb {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes successPop {
          0% { transform: scale(0.8); opacity: 0; }
          60% { transform: scale(1.05); }
          100% { transform: scale(1); opacity: 1; }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a12; }
        ::-webkit-scrollbar-thumb { background: #4ECDC4; border-radius: 3px; }
        ::placeholder { color: rgba(255,255,255,0.25); }
        select option { background: #16213e; color: #fff; }
      `}</style>

      {/* Ambient Orbs */}
      <FloatingOrb style={{ width: "500px", height: "500px", background: "#4ECDC4", top: "5%", left: "-8%", animation: "floatOrb 8s ease-in-out infinite" }} />
      <FloatingOrb style={{ width: "350px", height: "350px", background: "#C77DFF", top: "40%", right: "-5%", animation: "floatOrb 10s ease-in-out infinite reverse" }} />
      <FloatingOrb style={{ width: "250px", height: "250px", background: "#FF6B6B", bottom: "10%", left: "35%", animation: "floatOrb 7s ease-in-out infinite" }} />

      {/* Navbar */}
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 5%", height: "72px",
          background: "rgba(10,10,18,0.92)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "40px", height: "40px",
              background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
              borderRadius: "12px",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "18px", fontWeight: "900",
              color: "#fff", fontFamily: "'Playfair Display', serif",
              boxShadow: "0 0 20px #4ECDC466",
              animation: "pulse 3s ease-in-out infinite",
            }}
          >W</div>
          <span
            style={{
              fontSize: "22px", fontWeight: "700",
              fontFamily: "'Playfair Display', serif",
              letterSpacing: "-0.5px",
              background: "linear-gradient(135deg, #fff, #4ECDC4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >Workfolio</span>
        </Link>

        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["Explore", "Categories", "Artists", "About"].map((link) => (
            <a key={link} href="#"
              style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", fontSize: "13px", letterSpacing: "0.5px", transition: "color 0.2s ease" }}
              onMouseEnter={(e) => (e.target.style.color = "#4ECDC4")}
              onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.55)")}
            >{link}</a>
          ))}
          <Link to="/works">
            <button style={{
              background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
              border: "none", borderRadius: "30px", padding: "9px 22px",
              color: "#fff", fontFamily: "'Space Mono', monospace",
              fontSize: "13px", fontWeight: "700", cursor: "pointer", letterSpacing: "0.5px",
            }}>Explore Works</button>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div style={{ paddingTop: "120px", paddingBottom: "80px", display: "flex", justifyContent: "center", alignItems: "flex-start", minHeight: "100vh" }}>
        <div style={{ width: "100%", maxWidth: "640px", padding: "0 24px" }}>

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "48px", animation: "fadeSlideUp 0.6s ease forwards" }}>
            <div
              style={{
                display: "inline-block",
                background: "rgba(78,205,196,0.12)",
                border: "1px solid rgba(78,205,196,0.3)",
                borderRadius: "30px",
                padding: "6px 18px",
                fontSize: "11px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "#4ECDC4",
                marginBottom: "20px",
              }}
            >✦ Share Your Opportunity</div>

            <h1
              style={{
                fontSize: "clamp(36px, 6vw, 60px)",
                fontWeight: "900",
                fontFamily: "'Playfair Display', serif",
                margin: "0 0 16px",
                lineHeight: "1.1",
                letterSpacing: "-1.5px",
                animation: "fadeSlideUp 0.7s ease forwards",
                animationDelay: "0.1s",
                opacity: 0,
              }}
            >
              Post a{" "}
              <span style={{
                background: "linear-gradient(135deg, #4ECDC4, #C77DFF, #FF6B6B)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>Creative</span>
              <br />Job
            </h1>

            <p style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: "15px",
              lineHeight: "1.7",
              animation: "fadeSlideUp 0.7s ease forwards",
              animationDelay: "0.2s",
              opacity: 0,
            }}>
              Connect with talented creators from our community.
            </p>
          </div>

          {/* Success State */}
          {submitted ? (
            <div
              style={{
                background: "linear-gradient(135deg, rgba(78,205,196,0.15), rgba(199,125,255,0.15))",
                border: "1px solid rgba(78,205,196,0.3)",
                borderRadius: "24px",
                padding: "60px 40px",
                textAlign: "center",
                animation: "successPop 0.5s ease forwards",
              }}
            >
              <div style={{ fontSize: "56px", marginBottom: "20px" }}>🎉</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: "900", marginBottom: "10px" }}>
                Job Posted!
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>Redirecting you to explore works…</p>
            </div>
          ) : (
            /* Form Card */
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "24px",
                padding: "40px",
                backdropFilter: "blur(10px)",
                animation: "fadeSlideUp 0.7s ease forwards",
                animationDelay: "0.3s",
                opacity: 0,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>

                {/* Job Title */}
                <div>
                  <label style={{ display: "block", fontSize: "11px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#4ECDC4", marginBottom: "8px" }}>
                    Job Title
                  </label>
                  <input
                    placeholder="e.g. Logo Design for Music Brand"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onFocus={() => setFocused("title")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle("title")}
                  />
                </div>

                {/* Category */}
                <div>
                  <label style={{ display: "block", fontSize: "11px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#C77DFF", marginBottom: "8px" }}>
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    onFocus={() => setFocused("category")}
                    onBlur={() => setFocused(null)}
                    style={{ ...inputStyle("category"), cursor: "pointer", appearance: "none", WebkitAppearance: "none" }}
                  >
                    <option value="" disabled>Select a category…</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label style={{ display: "block", fontSize: "11px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#FF6B6B", marginBottom: "8px" }}>
                    Description
                  </label>
                  <textarea
                    placeholder="Describe the project, deliverables, timeline, and what you're looking for…"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    onFocus={() => setFocused("description")}
                    onBlur={() => setFocused(null)}
                    rows={5}
                    style={{ ...inputStyle("description"), resize: "vertical", lineHeight: "1.7" }}
                  />
                </div>

                {/* Budget */}
                <div>
                  <label style={{ display: "block", fontSize: "11px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#FFB703", marginBottom: "8px" }}>
                    Budget (USD)
                  </label>
                  <div style={{ position: "relative" }}>
                    <span style={{
                      position: "absolute", left: "18px", top: "50%", transform: "translateY(-50%)",
                      color: "rgba(255,255,255,0.3)", fontSize: "16px", fontFamily: "'Playfair Display', serif",
                    }}>$</span>
                    <input
                      type="number"
                      placeholder="0"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      onFocus={() => setFocused("budget")}
                      onBlur={() => setFocused(null)}
                      style={{ ...inputStyle("budget"), paddingLeft: "36px" }}
                    />
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: "1px", background: "rgba(255,255,255,0.07)", margin: "4px 0" }} />

                {/* Submit */}
                <button
                  onClick={handleSubmit}
                  style={{
                    width: "100%",
                    background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
                    border: "none",
                    borderRadius: "50px",
                    padding: "16px",
                    color: "#fff",
                    fontSize: "15px",
                    fontFamily: "'Space Mono', monospace",
                    fontWeight: "700",
                    cursor: "pointer",
                    letterSpacing: "0.5px",
                    boxShadow: "0 10px 40px rgba(78,205,196,0.35)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 16px 50px rgba(78,205,196,0.5)"; }}
                  onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 10px 40px rgba(78,205,196,0.35)"; }}
                >
                  Post Job →
                </button>

                <p style={{ textAlign: "center", fontSize: "11px", color: "rgba(255,255,255,0.25)", margin: 0 }}>
                  Your job will be visible to 4.8K+ artists in the community
                </p>
              </div>
            </div>
          )}

          {/* Back link */}
          <div style={{ textAlign: "center", marginTop: "32px", animation: "fadeSlideUp 0.7s ease forwards", animationDelay: "0.5s", opacity: 0 }}>
            <Link
              to="/"
              style={{
                color: "rgba(255,255,255,0.35)",
                textDecoration: "none",
                fontSize: "12px",
                letterSpacing: "0.5px",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#4ECDC4")}
              onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.35)")}
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobSharePage;