import React, { useState, useEffect } from "react";

const links = [
  { href: "#home", label: "Home", icon: "🏠" },
  { href: "#apod", label: "APOD", icon: "🛰️" },
  { href: "#solar", label: "Solar", icon: "🌞" },
  { href: "#launches", label: "Launches", icon: "🚀" },
  { href: "#quiz", label: "Quiz", icon: "🧠" },
];

// Some fun space facts
const SPACE_FACTS = [
  "Did you know? Jupiter is so big that all other planets could fit inside it!",
  "The Sun accounts for 99.86% of the solar system's mass.",
  "Neutron stars can spin up to 600 times per second!",
  "Venus rotates backwards compared to most planets.",
  "A day on Mercury is longer than its year!",
];

export default function Navbar({ dark, setDark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [factIndex, setFactIndex] = useState(0);
  const [showTooltip, setShowTooltip] = useState(false);

  // Rotate space facts every 6 seconds
  useEffect(() => {
    const id = setInterval(() => {
      setFactIndex((i) => (i + 1) % SPACE_FACTS.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const headerStyle = {
    display: "flex",
    flexDirection: "column",
    background: dark === "dark" ? "#0b0f1a" : "#f9f9f9",
    color: dark === "dark" ? "#fff" : "#222",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
    transition: "all 0.3s ease",
    fontFamily: "'Arial', sans-serif",
  };

  const topBarStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
  };

  const brandStyle = {
    fontSize: "1.6rem",
    fontWeight: "bold",
    letterSpacing: "1px",
    cursor: "pointer",
    position: "relative",
  };

  const tooltipStyle = {
    position: "absolute",
    top: "125%",
    left: "50%",
    transform: "translateX(-50%)",
    background: dark === "dark" ? "#222" : "#fff",
    color: dark === "dark" ? "#ffd700" : "#000",
    padding: "0.5rem 1rem",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
    whiteSpace: "nowrap",
    fontSize: "0.9rem",
    pointerEvents: "none",
    opacity: showTooltip ? 1 : 0,
    transition: "opacity 0.3s ease",
  };

  const navStyle = {
    display: "flex",
    gap: "1.5rem",
    alignItems: "center",
  };

  const linkStyle = {
    textDecoration: "none",
    fontSize: "1rem",
    fontWeight: 500,
    color: dark === "dark" ? "#ddd" : "#333",
    transition: "color 0.3s ease, transform 0.2s ease",
    display: "flex",
    alignItems: "center",
    gap: "0.3rem",
  };

  const buttonStyle = {
    fontSize: "1.2rem",
    cursor: "pointer",
    background: "transparent",
    border: "none",
    color: dark === "dark" ? "#ffd700" : "#444",
    transition: "transform 0.3s ease",
    marginLeft: "1rem",
  };

  const hamburgerStyle = {
    fontSize: "1.5rem",
    cursor: "pointer",
    display: "none",
    background: "transparent",
    border: "none",
    color: dark === "dark" ? "#fff" : "#222",
  };

  const mobileMenuStyle = {
    display: menuOpen ? "flex" : "none",
    flexDirection: "column",
    position: "absolute",
    top: "70px",
    right: "20px",
    background: dark === "dark" ? "#0b0f1a" : "#fff",
    padding: "1rem",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    gap: "1rem",
  };

  const factStyle = {
    textAlign: "center",
    fontSize: "0.9rem",
    padding: "0.3rem",
    background: dark === "dark" ? "#140246" : "#e0e0e0",
    color: dark === "dark" ? "#ffd700" : "#333",
    fontStyle: "italic",
  };

  return (
    <header style={headerStyle}>
      <div style={topBarStyle}>
        {/* Brand */}
        <div
          style={brandStyle}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          🚀 Space Explorer
          <div style={tooltipStyle}>
            Explore the universe, upcoming launches, planets, and more!
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="nav-links" style={navStyle}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={linkStyle}
              onMouseOver={(e) => (e.target.style.color = "#4dabf7")}
              onMouseOut={(e) =>
                (e.target.style.color = dark === "dark" ? "#ddd" : "#333")
              }
            >
              {l.icon} {l.label}
            </a>
          ))}
        </nav>

        
        <div style={{ display: "flex", alignItems: "center" }}>
          <button
            style={buttonStyle}
            onClick={() => setDark((d) => (d === "dark" ? "light" : "dark"))}
            aria-label="Toggle Theme"
            onMouseOver={(e) => (e.target.style.transform = "scale(1.2)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            {dark === "dark" ? "☀️" : "🌙"}
          </button>

          <button
            style={hamburgerStyle}
            className="hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div style={mobileMenuStyle} className="mobile-menu">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={linkStyle}
              onClick={() => setMenuOpen(false)}
            >
              {l.icon} {l.label}
            </a>
          ))}
        </div>
      </div>

      {/* Live space fact ticker */}
      <div style={factStyle}>{SPACE_FACTS[factIndex]}</div>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          .hamburger {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
