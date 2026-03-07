import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const categoryColors = {
  "Digital Art":    { color: "#FF6B6B", accent: "#FFE66D" },
  "Photography":    { color: "#4ECDC4", accent: "#1A535C" },
  "Animation":      { color: "#C77DFF", accent: "#E0AAFF" },
  "Product Design": { color: "#F4845F", accent: "#F7C59F" },
  "Typography":     { color: "#06D6A0", accent: "#118AB2" },
  "3D Art":         { color: "#FFB703", accent: "#FB8500" },
  "Other":          { color: "#A8DADC", accent: "#457B9D" },
};

const getColors = (category) =>
  categoryColors[category] || { color: "#4ECDC4", accent: "#C77DFF" };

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

const JobCard = ({ job, index }) => {
  const [hovered, setHovered] = useState(false);
  const { color, accent } = getColors(job.category);

  // Initials from title
  const initials = job.title
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  return (
    <Link to={`/job/${job.id}`} style={{ textDecoration: "none" }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered
            ? "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)"
            : "rgba(255,255,255,0.03)",
          border: `1px solid ${hovered ? color : "rgba(255,255,255,0.08)"}`,
          borderRadius: "20px",
          overflow: "hidden",
          cursor: "pointer",
          transform: hovered ? "translateY(-8px) scale(1.02)" : "translateY(0) scale(1)",
          transition: "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
          boxShadow: hovered ? `0 20px 60px ${color}30` : "0 4px 20px rgba(0,0,0,0.3)",
          animation: "fadeSlideUp 0.6s ease forwards",
          animationDelay: `${index * 0.08}s`,
          opacity: 0,
          /* FIXED HEIGHT for uniform cards */
          display: "flex",
          flexDirection: "column",
          height: "340px",
        }}
      >
        {/* Card Top – Color Block */}
        <div
          style={{
            background: `linear-gradient(135deg, ${color}44 0%, ${accent}22 100%)`,
            height: "140px",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Avatar circle */}
          <div
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${color}, ${accent})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: "900",
              color: "#fff",
              fontFamily: "'Playfair Display', serif",
              boxShadow: `0 0 40px ${color}66`,
              transform: hovered ? "scale(1.1) rotate(5deg)" : "scale(1) rotate(0deg)",
              transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            {initials}
          </div>

          {/* Category badge */}
          {job.category && (
            <div
              style={{
                position: "absolute",
                top: "12px",
                right: "14px",
                background: `${color}33`,
                border: `1px solid ${color}55`,
                borderRadius: "20px",
                padding: "4px 12px",
                fontSize: "10px",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: color,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              {job.category}
            </div>
          )}
        </div>

        {/* Card Body */}
        <div
          style={{
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            flex: 1,
            overflow: "hidden",
          }}
        >
          {/* Title — fixed 2 lines max */}
          <h3
            style={{
              margin: "0 0 6px",
              fontSize: "18px",
              fontWeight: "700",
              color: "#fff",
              fontFamily: "'Playfair Display', serif",
              letterSpacing: "-0.3px",
              lineHeight: "1.3",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {job.title}
          </h3>

          {/* Description — fixed 2 lines max */}
          <p
            style={{
              margin: "0 0 auto",
              fontSize: "12px",
              color: "rgba(255,255,255,0.4)",
              fontFamily: "'Space Mono', monospace",
              lineHeight: "1.7",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {job.description}
          </p>

          {/* Bottom row — budget + CTA */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "16px",
              flexShrink: 0,
            }}
          >
            {/* Budget pill */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: `${color}18`,
                border: `1px solid ${color}40`,
                borderRadius: "30px",
                padding: "6px 14px",
                color: color,
                fontSize: "13px",
                fontFamily: "'Space Mono', monospace",
                fontWeight: "700",
              }}
            >
              ₹{Number(job.budget).toLocaleString()}
            </div>

            {/* View button */}
            <button
              style={{
                background: `linear-gradient(135deg, ${color}, ${accent})`,
                border: "none",
                borderRadius: "30px",
                padding: "7px 18px",
                cursor: "pointer",
                color: "#fff",
                fontSize: "12px",
                fontFamily: "'Space Mono', monospace",
                fontWeight: "700",
                letterSpacing: "0.5px",
                opacity: hovered ? 1 : 0.8,
                transition: "all 0.3s ease",
              }}
            >
              View Job →
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default function WorksPage() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("All");
  const [scrollY, setScrollY] = useState(0);

  const categories = ["All", "Digital Art", "Photography", "Animation", "Product Design", "Typography", "3D Art", "Other"];

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("jobs")) || [];
    setJobs(stored);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filtered = filter === "All" ? jobs : jobs.filter((j) => j.category === filter);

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
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a12; }
        ::-webkit-scrollbar-thumb { background: #4ECDC4; border-radius: 3px; }
      `}</style>

      {/* Ambient Orbs */}
      <FloatingOrb style={{ width: "600px", height: "600px", background: "#4ECDC4", top: "5%", left: "-10%", animation: "floatOrb 8s ease-in-out infinite" }} />
      <FloatingOrb style={{ width: "400px", height: "400px", background: "#C77DFF", top: "25%", right: "-5%", animation: "floatOrb 10s ease-in-out infinite reverse" }} />
      <FloatingOrb style={{ width: "300px", height: "300px", background: "#FF6B6B", bottom: "15%", left: "40%", animation: "floatOrb 7s ease-in-out infinite" }} />

      {/* Navbar */}
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 5%", height: "72px",
          background: scrollY > 50 ? "rgba(10,10,18,0.92)" : "transparent",
          backdropFilter: scrollY > 50 ? "blur(20px)" : "none",
          borderBottom: scrollY > 50 ? "1px solid rgba(255,255,255,0.07)" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "40px", height: "40px",
              background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
              borderRadius: "12px",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "18px", fontWeight: "900", color: "#fff",
              fontFamily: "'Playfair Display', serif",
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
          <Link to="/sharejob">
            <button style={{
              background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
              border: "none", borderRadius: "30px", padding: "9px 22px",
              color: "#fff", fontFamily: "'Space Mono', monospace",
              fontSize: "13px", fontWeight: "700", cursor: "pointer", letterSpacing: "0.5px",
            }}>Post Work</button>
          </Link>
        </div>
      </nav>

      {/* Page Header */}
      <section style={{ paddingTop: "130px", paddingBottom: "50px", textAlign: "center", position: "relative" }}>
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
            animation: "fadeSlideUp 0.6s ease forwards",
          }}
        >✦ Open Opportunities</div>

        <h1
          style={{
            fontSize: "clamp(40px, 6vw, 72px)",
            fontWeight: "900",
            fontFamily: "'Playfair Display', serif",
            margin: "0 0 16px",
            lineHeight: "1.05",
            letterSpacing: "-2px",
            animation: "fadeSlideUp 0.7s ease forwards",
            animationDelay: "0.1s",
            opacity: 0,
          }}
        >
          Explore{" "}
          <span style={{
            background: "linear-gradient(135deg, #4ECDC4, #C77DFF, #FF6B6B)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>Jobs</span>
        </h1>

        <p style={{
          fontSize: "16px", color: "rgba(255,255,255,0.4)",
          maxWidth: "440px", margin: "0 auto",
          lineHeight: "1.7",
          animation: "fadeSlideUp 0.7s ease forwards",
          animationDelay: "0.2s", opacity: 0,
        }}>
          {jobs.length} {jobs.length === 1 ? "opportunity" : "opportunities"} posted by the community
        </p>
      </section>

      {/* Filter Bar */}
      <section style={{ padding: "0 5% 40px" }}>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                background: filter === cat ? "linear-gradient(135deg, #4ECDC4, #C77DFF)" : "rgba(255,255,255,0.05)",
                border: `1px solid ${filter === cat ? "transparent" : "rgba(255,255,255,0.1)"}`,
                borderRadius: "30px",
                padding: "8px 20px",
                color: filter === cat ? "#fff" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                fontSize: "12px",
                fontFamily: "'Space Mono', monospace",
                letterSpacing: "0.5px",
                transition: "all 0.3s ease",
              }}
            >{cat}</button>
          ))}
        </div>
      </section>

      {/* Cards Grid */}
      <section style={{ padding: "0 5% 100px" }}>
        {filtered.length === 0 ? (
          /* Empty State */
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontSize: "56px", marginBottom: "20px" }}>🎨</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: "700", marginBottom: "12px", color: "rgba(255,255,255,0.7)" }}>
              No jobs here yet
            </h3>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "13px", marginBottom: "28px" }}>
              Be the first to post an opportunity in this category.
            </p>
            <Link to="/sharejob">
              <button style={{
                background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
                border: "none", borderRadius: "50px",
                padding: "14px 32px", color: "#fff",
                fontSize: "14px", fontFamily: "'Space Mono', monospace",
                fontWeight: "700", cursor: "pointer",
                boxShadow: "0 10px 40px rgba(78,205,196,0.35)",
              }}>Post a Job →</button>
            </Link>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "24px",
              maxWidth: "1200px",
              margin: "0 auto",
              /* align-items: stretch ensures grid rows match height */
              alignItems: "stretch",
            }}
          >
            {filtered.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* CTA Footer */}
      <section
        style={{
          margin: "0 5% 80px",
          background: "linear-gradient(135deg, rgba(78,205,196,0.15), rgba(199,125,255,0.15))",
          border: "1px solid rgba(78,205,196,0.2)",
          borderRadius: "24px",
          padding: "60px 40px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <h2 style={{
          fontSize: "clamp(26px, 4vw, 44px)",
          fontFamily: "'Playfair Display', serif",
          fontWeight: "900", margin: "0 0 14px", letterSpacing: "-1px",
        }}>
          Have a project in mind?
        </h2>
        <p style={{ color: "rgba(255,255,255,0.45)", marginBottom: "30px", fontSize: "15px" }}>
          Post your job and connect with talented creators today.
        </p>
        <Link to="/sharejob">
          <button style={{
            background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
            border: "none", borderRadius: "50px",
            padding: "16px 40px", color: "#fff", fontSize: "15px",
            fontFamily: "'Space Mono', monospace",
            fontWeight: "700", cursor: "pointer",
            boxShadow: "0 10px 40px rgba(78,205,196,0.4)",
          }}>Post a Job Free →</button>
        </Link>
      </section>
    </div>
  );
}