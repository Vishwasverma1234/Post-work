import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";




const works = [
  {
    id: 1,
    author: "Sofia Reyes",
    role: "Illustrator",
    title: "Neon Dreamscape",
    category: "Digital Art",
    likes: 284,
    color: "#FF6B6B",
    accent: "#FFE66D",
    avatar: "SR",
    tags: ["Illustration", "Neon", "Fantasy"],
  },
  {
    id: 2,
    author: "Marcus Obi",
    role: "Photographer",
    title: "Urban Solitude",
    category: "Photography",
    likes: 512,
    color: "#4ECDC4",
    accent: "#1A535C",
    avatar: "MO",
    tags: ["Street", "B&W", "Minimal"],
  },
  {
    id: 3,
    author: "Yuki Tanaka",
    role: "Motion Designer",
    title: "Fluid Forms",
    category: "Animation",
    likes: 391,
    color: "#C77DFF",
    accent: "#E0AAFF",
    avatar: "YT",
    tags: ["Motion", "3D", "Abstract"],
  },
  {
    id: 4,
    author: "Leila Hassan",
    role: "UI Designer",
    title: "Micro Moments",
    category: "Product Design",
    likes: 178,
    color: "#F4845F",
    accent: "#F7C59F",
    avatar: "LH",
    tags: ["UI", "Interaction", "System"],
  },
  {
    id: 5,
    author: "Diego Mora",
    role: "Typographer",
    title: "Letters Alive",
    category: "Typography",
    likes: 443,
    color: "#06D6A0",
    accent: "#118AB2",
    avatar: "DM",
    tags: ["Type", "Poster", "Kinetic"],
  },
  {
    id: 6,
    author: "Priya Sharma",
    role: "Sculptor",
    title: "Clay Cosmos",
    category: "3D Art",
    likes: 267,
    color: "#FFB703",
    accent: "#FB8500",
    avatar: "PS",
    tags: ["Sculpture", "Organic", "Texture"],
  },
];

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
          ? `linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)`
          : "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? work.color : "rgba(255,255,255,0.08)"}`,
        borderRadius: "20px",
        padding: "0",
        cursor: "pointer",
        transform: hovered ? "translateY(-8px) scale(1.02)" : "translateY(0) scale(1)",
        transition: "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
        animationDelay: `${index * 0.1}s`,
        animation: "fadeSlideUp 0.6s ease forwards",
        opacity: 0,
        overflow: "hidden",
        boxShadow: hovered ? `0 20px 60px ${work.color}30` : "0 4px 20px rgba(0,0,0,0.3)",
      }}
    >
      {/* Card Top – Color Block */}
      <div
        style={{
          background: `linear-gradient(135deg, ${work.color}44 0%, ${work.accent}22 100%)`,
          height: "160px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${work.color}, ${work.accent})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "28px",
            fontWeight: "900",
            color: "#fff",
            fontFamily: "'Playfair Display', serif",
            boxShadow: `0 0 40px ${work.color}66`,
            transform: hovered ? "scale(1.1) rotate(5deg)" : "scale(1) rotate(0deg)",
            transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          {work.avatar}
        </div>
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "14px",
            background: `${work.color}33`,
            border: `1px solid ${work.color}55`,
            borderRadius: "20px",
            padding: "4px 12px",
            fontSize: "10px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: work.color,
            fontFamily: "'Space Mono', monospace",
          }}
        >
          {work.category}
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: "20px 22px 22px" }}>
        <h3
          style={{
            margin: "0 0 4px",
            fontSize: "20px",
            fontWeight: "700",
            color: "#fff",
            fontFamily: "'Playfair Display', serif",
            letterSpacing: "-0.3px",
          }}
        >
          {work.title}
        </h3>
        <p
          style={{
            margin: "0 0 14px",
            fontSize: "13px",
            color: "rgba(255,255,255,0.45)",
            fontFamily: "'Space Mono', monospace",
          }}
        >
          by {work.author} · {work.role}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "18px" }}>
          {work.tags.map((tag) => (
            <span
              key={tag}
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "6px",
                padding: "3px 10px",
                fontSize: "11px",
                color: "rgba(255,255,255,0.55)",
                fontFamily: "'Space Mono', monospace",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <button
            onClick={handleLike}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: liked ? `${work.color}22` : "transparent",
              border: `1px solid ${liked ? work.color : "rgba(255,255,255,0.15)"}`,
              borderRadius: "30px",
              padding: "6px 14px",
              cursor: "pointer",
              color: liked ? work.color : "rgba(255,255,255,0.5)",
              fontSize: "13px",
              fontFamily: "'Space Mono', monospace",
              transition: "all 0.3s ease",
              transform: liked ? "scale(1.05)" : "scale(1)",
            }}
          >
            <span style={{ fontSize: "16px" }}>{liked ? "❤️" : "🤍"}</span>
            {likeCount}
          </button>

          <button
            style={{
              background: `linear-gradient(135deg, ${work.color}, ${work.accent})`,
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
            View Work →
          </button>
        </div>
      </div>
    </div>
  );
};

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Digital Art", "Photography", "Animation", "Product Design", "Typography", "3D Art"];
  const filtered = filter === "All" ? works : works.filter((w) => w.category === filter);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouse);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a12",
        color: "#fff",
        fontFamily: "'Space Mono', monospace",
        overflowX: "hidden",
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
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes floatOrb {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a12; }
        ::-webkit-scrollbar-thumb { background: #4ECDC4; border-radius: 3px; }
      `}</style>

      {/* Ambient orbs */}
      <FloatingOrb
        style={{
          width: "600px", height: "600px",
          background: "#4ECDC4",
          top: "10%", left: "-10%",
          animation: "floatOrb 8s ease-in-out infinite",
        }}
      />
      <FloatingOrb
        style={{
          width: "400px", height: "400px",
          background: "#C77DFF",
          top: "30%", right: "-5%",
          animation: "floatOrb 10s ease-in-out infinite reverse",
        }}
      />
      <FloatingOrb
        style={{
          width: "300px", height: "300px",
          background: "#FF6B6B",
          bottom: "20%", left: "40%",
          animation: "floatOrb 7s ease-in-out infinite",
        }}
      />

      {/* Navbar */}
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 5%",
          height: "72px",
          background: scrollY > 50 ? "rgba(10,10,18,0.92)" : "transparent",
          backdropFilter: scrollY > 50 ? "blur(20px)" : "none",
          borderBottom: scrollY > 50 ? "1px solid rgba(255,255,255,0.07)" : "none",
          transition: "all 0.4s ease",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", animation: "slideIn 0.6s ease forwards" }}>
          <div
            style={{
              width: "40px", height: "40px",
              background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
              borderRadius: "12px",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "18px", fontWeight: "900",
              color: "#fff",
              fontFamily: "'Playfair Display', serif",
              boxShadow: "0 0 20px #4ECDC466",
              animation: "pulse 3s ease-in-out infinite",
            }}
          >
            W
          </div>
          <span
            style={{
              fontSize: "22px", fontWeight: "700",
              fontFamily: "'Playfair Display', serif",
              letterSpacing: "-0.5px",
              background: "linear-gradient(135deg, #fff, #4ECDC4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Workfolio
          </span>
        </div>

        {/* Nav Links */}
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["Explore", "Categories", "Artists", "About"].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                color: "rgba(255,255,255,0.55)",
                textDecoration: "none",
                fontSize: "13px",
                letterSpacing: "0.5px",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#4ECDC4")}
              onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.55)")}
            >
              {link}
            </a>
          ))}
          <button
            style={{
              background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
              border: "none",
              borderRadius: "30px",
              padding: "9px 22px",
              color: "#fff",
              fontFamily: "'Space Mono', monospace",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              letterSpacing: "0.5px",
            }}
          >
            Post Work
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          paddingTop: "180px",
          paddingBottom: "100px",
          textAlign: "center",
          position: "relative",
        }}
      >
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
            marginBottom: "28px",
            animation: "fadeSlideUp 0.6s ease forwards",
          }}
        >
          ✦ Creative Community Platform
        </div>

        <h1
          style={{
            fontSize: "clamp(52px, 8vw, 100px)",
            fontWeight: "900",
            fontFamily: "'Playfair Display', serif",
            margin: "0 0 20px",
            lineHeight: "1.05",
            letterSpacing: "-2px",
            animation: "fadeSlideUp 0.7s ease forwards",
            animationDelay: "0.1s",
            opacity: 0,
          }}
        >
          Where Great{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #4ECDC4, #C77DFF, #FF6B6B)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Work
          </span>
          <br />
          Lives Forever
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "rgba(255,255,255,0.45)",
            maxWidth: "520px",
            margin: "0 auto 44px",
            lineHeight: "1.7",
            animation: "fadeSlideUp 0.7s ease forwards",
            animationDelay: "0.2s",
            opacity: 0,
          }}
        >
          Discover, share, and celebrate the creative work of artists, designers, and makers worldwide.
        </p>

        <div
          style={{
            display: "flex", gap: "14px", justifyContent: "center",
            animation: "fadeSlideUp 0.7s ease forwards",
            animationDelay: "0.3s",
            opacity: 0,
          }}
        >
         <Link to="/works">
        <button
          style={{
            background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
            border: "none",
            borderRadius: "50px",
            padding: "16px 36px",
            color: "#fff",
            fontSize: "15px",
            fontFamily: "'Space Mono', monospace",
            fontWeight: "700",
            cursor: "pointer",
            boxShadow: "0 10px 40px rgba(78,205,196,0.35)",
            letterSpacing: "0.5px",
          }}
        >
          Explore Works →
        </button>
      </Link>
          <button
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "50px",
              padding: "16px 36px",
              color: "#fff", fontSize: "15px",
              fontFamily: "'Space Mono', monospace",
              cursor: "pointer",
              letterSpacing: "0.5px",
            }}
          >
            Share Yours
          </button>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex", justifyContent: "center", gap: "60px",
            marginTop: "72px",
            animation: "fadeSlideUp 0.7s ease forwards",
            animationDelay: "0.4s", opacity: 0,
          }}
        >
          {[["12K+", "Works Posted"], ["4.8K", "Artists"], ["92K", "Monthly Views"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "32px", fontWeight: "900",
                  fontFamily: "'Playfair Display', serif",
                  background: "linear-gradient(135deg, #fff, #4ECDC4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {num}
              </div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "4px", letterSpacing: "1px" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Bar */}
      <section style={{ padding: "0 5% 50px" }}>
        <div
          style={{
            display: "flex", gap: "10px", flexWrap: "wrap",
            justifyContent: "center", marginBottom: "16px",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                background: filter === cat
                  ? "linear-gradient(135deg, #4ECDC4, #C77DFF)"
                  : "rgba(255,255,255,0.05)",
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
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Cards Grid */}
      <section style={{ padding: "0 5% 120px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "24px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {filtered.map((work, i) => (
            <WorkCard key={work.id} work={work} index={i} />
          ))}
        </div>
      </section>

      {/* CTA Footer Banner */}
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
        <h2
          style={{
            fontSize: "clamp(28px, 4vw, 48px)",
            fontFamily: "'Playfair Display', serif",
            fontWeight: "900",
            margin: "0 0 16px",
            letterSpacing: "-1px",
          }}
        >
          Ready to show the world your work?
        </h2>
        <p style={{ color: "rgba(255,255,255,0.45)", marginBottom: "32px", fontSize: "15px" }}>
          Join thousands of creators who share their work on Workfolio every day.
        </p>
        <button
          style={{
            background: "linear-gradient(135deg, #4ECDC4, #C77DFF)",
            border: "none", borderRadius: "50px",
            padding: "16px 40px",
            color: "#fff", fontSize: "15px",
            fontFamily: "'Space Mono', monospace",
            fontWeight: "700", cursor: "pointer",
            boxShadow: "0 10px 40px rgba(78,205,196,0.4)",
          }}
        >
          Start Posting Free →
        </button>
      </section>
    </div>
  );
}