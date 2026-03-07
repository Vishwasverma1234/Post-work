import { Link } from "react-router-dom";
import { useState, useEffect } from "react";


const works = [
  { id: 1, author: "Sofia Reyes", role: "Illustrator", title: "Neon Dreamscape", category: "Digital Art", likes: 284, color: "#B07D4E", avatar: "SR", tags: ["Illustration", "Neon", "Fantasy"] },
  { id: 2, author: "Marcus Obi", role: "Photographer", title: "Urban Solitude", category: "Photography", likes: 512, color: "#4E7D78", avatar: "MO", tags: ["Street", "B&W", "Minimal"] },
  { id: 3, author: "Yuki Tanaka", role: "Motion Designer", title: "Fluid Forms", category: "Animation", likes: 391, color: "#6B5EA8", avatar: "YT", tags: ["Motion", "3D", "Abstract"] },
  { id: 4, author: "Leila Hassan", role: "UI Designer", title: "Micro Moments", category: "Product Design", likes: 178, color: "#A85E5E", avatar: "LH", tags: ["UI", "Interaction", "System"] },
  { id: 5, author: "Diego Mora", role: "Typographer", title: "Letters Alive", category: "Typography", likes: 443, color: "#4E7A5E", avatar: "DM", tags: ["Type", "Poster", "Kinetic"] },
  { id: 6, author: "Priya Sharma", role: "Sculptor", title: "Clay Cosmos", category: "3D Art", likes: 267, color: "#A8895E", avatar: "PS", tags: ["Sculpture", "Organic", "Texture"] },
];

const WorkCard = ({ work, index }) => {
  const [hovered, setHovered] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(work.likes);

  const handleLike = (e) => {
    e.stopPropagation();
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? "linear-gradient(160deg, #ffffff 0%, #F7F3EE 100%)"
          : "linear-gradient(160deg, #FDFAF7 0%, #F5F0EA 100%)",
        border: `1px solid ${hovered ? work.color + "88" : "#DDD5C8"}`,
        borderRadius: "12px",
        overflow: "hidden",
        cursor: "pointer",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1)",
        boxShadow: hovered
          ? `0 20px 50px rgba(0,0,0,0.13), 0 0 0 1px ${work.color}22`
          : "0 2px 8px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.05)",
        animationDelay: `${index * 0.07}s`,
        animation: "cardIn 0.55s ease forwards",
        opacity: 0,
      }}
    >
      {/* Colored header area */}
      <div style={{
        background: `linear-gradient(135deg, ${work.color}18 0%, ${work.color}08 100%)`,
        borderBottom: `1px solid ${work.color}22`,
        padding: "22px 24px 18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "42px", height: "42px", borderRadius: "10px",
            background: `linear-gradient(135deg, ${work.color}33, ${work.color}55)`,
            border: `1.5px solid ${work.color}66`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "13px", fontWeight: "700", color: work.color,
            fontFamily: "'DM Sans', sans-serif", flexShrink: 0,
            boxShadow: `0 2px 8px ${work.color}22`,
          }}>
            {work.avatar}
          </div>
          <div>
            <div style={{ fontSize: "14px", fontWeight: "600", color: "#1C1714", fontFamily: "'DM Sans', sans-serif" }}>
              {work.author}
            </div>
            <div style={{ fontSize: "11px", color: "#8A7F74", fontFamily: "'DM Sans', sans-serif", marginTop: "1px" }}>
              {work.role}
            </div>
          </div>
        </div>
        <span style={{
          fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase",
          color: work.color, fontFamily: "'DM Sans', sans-serif", fontWeight: "700",
          background: `${work.color}18`, border: `1px solid ${work.color}33`,
          padding: "4px 10px", borderRadius: "20px",
        }}>
          {work.category}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: "20px 24px 22px" }}>
        <h3 style={{
          margin: "0 0 10px", fontSize: "21px", fontWeight: "700",
          color: "#1C1714", fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "-0.4px", lineHeight: "1.2",
        }}>
          {work.title}
        </h3>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "18px" }}>
          {work.tags.map((tag) => (
            <span key={tag} style={{
              background: "#EDE8E1", border: "1px solid #DDD5C8",
              borderRadius: "4px", padding: "3px 9px",
              fontSize: "10px", color: "#6B6259", fontFamily: "'DM Sans', sans-serif",
              letterSpacing: "0.3px", fontWeight: "500",
            }}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ height: "1px", background: "linear-gradient(to right, #DDD5C8, transparent)", marginBottom: "16px" }} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={handleLike} style={{
            display: "flex", alignItems: "center", gap: "6px",
            background: liked ? `${work.color}14` : "transparent",
            border: `1px solid ${liked ? work.color + "44" : "transparent"}`,
            borderRadius: "20px", padding: "5px 10px 5px 8px",
            cursor: "pointer", color: liked ? work.color : "#A09589",
            fontSize: "13px", fontFamily: "'DM Sans', sans-serif",
            transition: "all 0.2s ease",
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            {likeCount}
          </button>
          <button style={{
            background: hovered ? work.color : "transparent",
            border: `1px solid ${hovered ? work.color : "#C8BFB5"}`,
            borderRadius: "6px", padding: "7px 16px", cursor: "pointer",
            color: hovered ? "#fff" : "#4A4039",
            fontSize: "11px", fontFamily: "'DM Sans', sans-serif",
            fontWeight: "600", letterSpacing: "0.8px",
            textTransform: "uppercase", transition: "all 0.25s ease",
          }}>
            View Work
          </button>
        </div>
      </div>
    </div>
  );
};

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Digital Art", "Photography", "Animation", "Product Design", "Typography", "3D Art"];
  const filtered = filter === "All" ? works : works.filter((w) => w.category === filter);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#EDE8E0",
      color: "#1C1714",
      fontFamily: "'DM Sans', sans-serif",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        @keyframes cardIn {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #DDD5C8; }
        ::-webkit-scrollbar-thumb { background: #B07D4E; border-radius: 3px; }
        .nav-link {
          color: #6B6259; text-decoration: none; font-size: 13px;
          letter-spacing: 0.3px; transition: color 0.2s ease;
          font-family: 'DM Sans', sans-serif; font-weight: 500;
        }
        .nav-link:hover { color: #1C1714; }

        /* Background texture pattern */
        .bg-texture {
          position: fixed; inset: 0; pointer-events: none; z-index: 0;
          background-image:
            radial-gradient(ellipse at 20% 10%, rgba(176,125,78,0.12) 0%, transparent 55%),
            radial-gradient(ellipse at 85% 20%, rgba(107,94,168,0.07) 0%, transparent 45%),
            radial-gradient(ellipse at 60% 80%, rgba(78,125,120,0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 5% 90%, rgba(176,125,78,0.06) 0%, transparent 40%);
        }
        .bg-grain {
          position: fixed; inset: 0; pointer-events: none; z-index: 0; opacity: 0.035;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 180px;
        }
        .content { position: relative; z-index: 1; }
      `}</style>

      {/* Background layers */}
      <div className="bg-texture" />
      <div className="bg-grain" />

      <div className="content">

        {/* ── NAVBAR ── */}
        <nav style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 6%", height: "68px",
          background: scrollY > 40
            ? "rgba(237,232,224,0.92)"
            : "rgba(237,232,224,0.4)",
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${scrollY > 40 ? "#CCC5BA" : "rgba(180,168,155,0.3)"}`,
          transition: "all 0.3s ease",
        }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "34px", height: "34px",
              background: "linear-gradient(135deg, #1C1714, #2E2620)",
              borderRadius: "8px",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="7" height="7" rx="1" fill="#C4A882"/>
                <rect x="14" y="3" width="7" height="7" rx="1" fill="#C4A882" opacity="0.45"/>
                <rect x="3" y="14" width="7" height="7" rx="1" fill="#C4A882" opacity="0.3"/>
                <rect x="14" y="14" width="7" height="7" rx="1" fill="#C4A882" opacity="0.7"/>
              </svg>
            </div>
            <span style={{
              fontSize: "21px", fontWeight: "700",
              fontFamily: "'Cormorant Garamond', serif",
              letterSpacing: "0.2px", color: "#1C1714",
            }}>
              Workfolio
            </span>
          </div>

          {/* Links */}
          <div style={{ display: "flex", gap: "36px", alignItems: "center" }}>
            {["Explore", "Categories", "Artists", "About"].map((link) => (
              <a key={link} href="#" className="nav-link">{link}</a>
            ))}
          </div>

          {/* Auth */}
          <div style={{ display: "flex", gap: "10px" }}>
            <Link to="/login">
            <button
              style={{
                background: "rgba(255,255,255,0.5)",
                border: "1px solid #C8BFB5", borderRadius: "8px",
                padding: "8px 20px", color: "#3D3530",
                fontFamily: "'DM Sans', sans-serif", fontSize: "13px",
                fontWeight: "500", cursor: "pointer", letterSpacing: "0.2px",
                transition: "all 0.2s ease", backdropFilter: "blur(8px)",
              }}
              onMouseEnter={(e) => { e.target.style.background = "#fff"; e.target.style.borderColor = "#9A8E84"; }}
              onMouseLeave={(e) => { e.target.style.background = "rgba(255,255,255,0.5)"; e.target.style.borderColor = "#C8BFB5"; }}
            >
              Login
            </button>
            </Link>
            <Link to="/community">
            <button
              style={{
                background: "rgba(255,255,255,0.5)",
                border: "1px solid #C8BFB5", borderRadius: "8px",
                padding: "8px 20px", color: "#3D3530",
                fontFamily: "'DM Sans', sans-serif", fontSize: "13px",
                fontWeight: "500", cursor: "pointer", letterSpacing: "0.2px",
                transition: "all 0.2s ease", backdropFilter: "blur(8px)",
              }}
              onMouseEnter={(e) => { e.target.style.background = "#fff"; e.target.style.borderColor = "#9A8E84"; }}
              onMouseLeave={(e) => { e.target.style.background = "rgba(255,255,255,0.5)"; e.target.style.borderColor = "#C8BFB5"; }}
            >
              Community
            </button>
            </Link>

            <Link to="/register">
            <button
              style={{
                background: "linear-gradient(135deg, #1C1714, #2E2620)",
                border: "1px solid #1C1714", borderRadius: "8px",
                padding: "8px 20px", color: "#F5EFE6",
                fontFamily: "'DM Sans', sans-serif", fontSize: "13px",
                fontWeight: "500", cursor: "pointer", letterSpacing: "0.2px",
                transition: "all 0.2s ease",
                boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
              }}
              onMouseEnter={(e) => { e.target.style.background = "linear-gradient(135deg, #B07D4E, #C49060)"; e.target.style.borderColor = "#B07D4E"; }}
              onMouseLeave={(e) => { e.target.style.background = "linear-gradient(135deg, #1C1714, #2E2620)"; e.target.style.borderColor = "#1C1714"; }}
            >
              Register
            </button>
            </Link>
          </div>
        </nav>

        {/* ── HERO ── */}
        <section style={{
          padding: "148px 6% 80px",
          maxWidth: "1400px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "1.1fr 0.9fr",
          gap: "64px", alignItems: "center",
        }}>
          {/* Left */}
          <div style={{ animation: "fadeIn 0.7s ease forwards" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "24px" }}>
              <div style={{ width: "24px", height: "2px", background: "#B07D4E", borderRadius: "1px" }} />
              <span style={{ fontSize: "11px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#B07D4E", fontWeight: "600" }}>
                Creative Community
              </span>
            </div>

            <h1 style={{
              fontSize: "clamp(46px, 5.8vw, 80px)", fontWeight: "700",
              fontFamily: "'Cormorant Garamond', serif", lineHeight: "1.06",
              letterSpacing: "-2px", color: "#1C1714", marginBottom: "22px",
            }}>
              Where Great<br />
              <em style={{ color: "#B07D4E", fontStyle: "italic" }}>Work</em> Finds<br />
              Its Audience
            </h1>

            <p style={{
              fontSize: "16px", color: "#6B6259", lineHeight: "1.8",
              maxWidth: "430px", marginBottom: "38px",
            }}>
              Discover, share, and celebrate the creative work of artists,
              designers, and makers worldwide. A professional home for your portfolio.
            </p>

            <div style={{ display: "flex", gap: "12px" }}>
              <Link to="/works">
                <button
                  style={{
                    background: "linear-gradient(135deg, #1C1714, #2E2620)",
                    border: "none", borderRadius: "8px",
                    padding: "14px 30px", color: "#F5EFE6", fontSize: "13px",
                    fontFamily: "'DM Sans', sans-serif", fontWeight: "600",
                    cursor: "pointer", letterSpacing: "0.8px", textTransform: "uppercase",
                    transition: "all 0.25s ease",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                  }}
                  onMouseEnter={(e) => { e.target.style.background = "linear-gradient(135deg, #B07D4E, #C49060)"; e.target.style.boxShadow = "0 6px 20px rgba(176,125,78,0.35)"; }}
                  onMouseLeave={(e) => { e.target.style.background = "linear-gradient(135deg, #1C1714, #2E2620)"; e.target.style.boxShadow = "0 4px 16px rgba(0,0,0,0.2)"; }}
                >
                  Explore Works
                </button>
              </Link>
              <Link to="/sharejob">
                <button
                  style={{
                    background: "rgba(255,255,255,0.55)",
                    border: "1px solid #C8BFB5", borderRadius: "8px",
                    padding: "14px 30px", color: "#3D3530", fontSize: "13px",
                    fontFamily: "'DM Sans', sans-serif", fontWeight: "600",
                    cursor: "pointer", letterSpacing: "0.8px", textTransform: "uppercase",
                    transition: "all 0.25s ease", backdropFilter: "blur(8px)",
                  }}
                  onMouseEnter={(e) => { e.target.style.background = "#fff"; e.target.style.borderColor = "#9A8E84"; }}
                  onMouseLeave={(e) => { e.target.style.background = "rgba(255,255,255,0.55)"; e.target.style.borderColor = "#C8BFB5"; }}
                >
                  Share Yours
                </button>
              </Link>
            </div>
          </div>

          {/* Right — stats card */}
          <div style={{ animation: "fadeInRight 0.7s ease 0.18s forwards", opacity: 0 }}>
            <div style={{
              background: "linear-gradient(160deg, rgba(255,255,255,0.75) 0%, rgba(245,240,234,0.85) 100%)",
              border: "1px solid rgba(200,191,181,0.7)",
              borderRadius: "16px", padding: "40px 40px",
              boxShadow: "0 8px 40px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
              backdropFilter: "blur(16px)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
                <div style={{ width: "36px", height: "3px", background: "#B07D4E", borderRadius: "2px" }} />
                <span style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#B07D4E", fontWeight: "700" }}>
                  Platform Stats
                </span>
              </div>

              <p style={{ fontSize: "14px", color: "#8A7F74", lineHeight: "1.7", marginBottom: "28px" }}>
                Trusted by thousands of creative professionals across the globe.
              </p>

              {[["12K+", "Works Posted", "#B07D4E"], ["4.8K", "Active Artists", "#4E7D78"], ["92K", "Monthly Views", "#6B5EA8"]].map(([num, label, accent], i) => (
                <div key={label}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: accent }} />
                      <span style={{ fontSize: "12px", color: "#8A7F74", letterSpacing: "0.8px", textTransform: "uppercase", fontWeight: "500" }}>{label}</span>
                    </div>
                    <span style={{ fontSize: "28px", fontWeight: "700", fontFamily: "'Cormorant Garamond', serif", color: "#1C1714", letterSpacing: "-1px" }}>{num}</span>
                  </div>
                  {i < 2 && <div style={{ height: "1px", background: "linear-gradient(to right, #DDD5C8, transparent)" }} />}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION HEADER ── */}
        <div style={{ padding: "0 6%", maxWidth: "1400px", margin: "0 auto 28px", display: "flex", alignItems: "center", gap: "20px" }}>
          <h2 style={{
            fontSize: "26px", fontFamily: "'Cormorant Garamond', serif",
            fontWeight: "700", letterSpacing: "-0.5px", color: "#1C1714", whiteSpace: "nowrap",
          }}>
            Featured Works
          </h2>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, #C8BFB5, transparent)" }} />
        </div>

        {/* ── FILTER BAR ── */}
        <div style={{ padding: "0 6%", maxWidth: "1400px", margin: "0 auto 36px" }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  background: filter === cat
                    ? "linear-gradient(135deg, #1C1714, #2E2620)"
                    : "rgba(255,255,255,0.5)",
                  border: `1px solid ${filter === cat ? "#1C1714" : "#C8BFB5"}`,
                  borderRadius: "6px", padding: "7px 16px",
                  color: filter === cat ? "#F5EFE6" : "#6B6259",
                  cursor: "pointer", fontSize: "11px",
                  fontFamily: "'DM Sans', sans-serif", fontWeight: "600",
                  letterSpacing: "0.8px", textTransform: "uppercase",
                  transition: "all 0.2s ease",
                  backdropFilter: "blur(8px)",
                  boxShadow: filter === cat ? "0 2px 8px rgba(0,0,0,0.15)" : "none",
                }}
                onMouseEnter={(e) => {
                  if (filter !== cat) { e.target.style.background = "#fff"; e.target.style.borderColor = "#9A8E84"; e.target.style.color = "#1C1714"; }
                }}
                onMouseLeave={(e) => {
                  if (filter !== cat) { e.target.style.background = "rgba(255,255,255,0.5)"; e.target.style.borderColor = "#C8BFB5"; e.target.style.color = "#6B6259"; }
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── CARDS GRID ── */}
        <section style={{ padding: "0 6% 90px", maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "22px" }}>
            {filtered.map((work, i) => (
              <WorkCard key={work.id} work={work} index={i} />
            ))}
          </div>
        </section>

        {/* ── CTA BANNER ── */}
        <section style={{ padding: "0 6% 90px", maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{
            background: "linear-gradient(135deg, #1C1714 0%, #2A2118 50%, #1C1714 100%)",
            borderRadius: "16px", padding: "64px 60px",
            display: "grid", gridTemplateColumns: "1fr auto",
            alignItems: "center", gap: "40px",
            boxShadow: "0 16px 60px rgba(0,0,0,0.2)",
            border: "1px solid rgba(255,255,255,0.06)",
            position: "relative", overflow: "hidden",
          }}>
            {/* Subtle background accent */}
            <div style={{
              position: "absolute", top: "-60px", right: "200px",
              width: "300px", height: "300px",
              background: "radial-gradient(circle, rgba(176,125,78,0.12) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "18px" }}>
                <div style={{ width: "20px", height: "2px", background: "#B07D4E", borderRadius: "1px" }} />
                <span style={{ fontSize: "10px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#B07D4E", fontWeight: "700" }}>
                  Join Workfolio
                </span>
              </div>
              <h2 style={{
                fontSize: "clamp(28px, 3.5vw, 46px)", fontFamily: "'Cormorant Garamond', serif",
                fontWeight: "700", color: "#F5EFE6", letterSpacing: "-1px",
                lineHeight: "1.1", marginBottom: "12px",
              }}>
                Ready to show the world<br />
                <em style={{ fontStyle: "italic", color: "#C4A882" }}>your work?</em>
              </h2>
              <p style={{ color: "rgba(245,239,230,0.45)", fontSize: "15px", lineHeight: "1.65" }}>
                Join thousands of creators who share their work every day.
              </p>
            </div>
            <button
              style={{
                background: "linear-gradient(135deg, #B07D4E, #C49060)",
                border: "none", borderRadius: "10px",
                padding: "16px 36px", color: "#fff", fontSize: "13px",
                fontFamily: "'DM Sans', sans-serif", fontWeight: "700",
                cursor: "pointer", letterSpacing: "0.8px", textTransform: "uppercase",
                whiteSpace: "nowrap", transition: "all 0.25s ease",
                boxShadow: "0 4px 20px rgba(176,125,78,0.4)",
              }}
              onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 28px rgba(176,125,78,0.5)"; }}
              onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 20px rgba(176,125,78,0.4)"; }}
            >
              Start Posting Free
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}