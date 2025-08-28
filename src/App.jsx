// src/App.jsx
import React, { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import StarfieldCanvas from "./components/StarfieldCanvas.jsx";
import APOD from "./features/APOD.jsx";
import SolarSystem from "./features/SolarSystem.jsx";
import LaunchTracker from "./features/LaunchTracker.jsx";
import Quiz from "./features/Quiz.jsx";

export default function App() {
  // Theme
  const [dark, setDark] = useState(() => localStorage.getItem("theme") || "dark");
  useEffect(() => {
    localStorage.setItem("theme", dark);
  }, [dark]);

  // Shared styles based on theme (no external CSS)
  const palette = useMemo(() => {
    const isDark = dark === "dark";
    return {
      isDark,
      bgPanel: isDark ? "rgba(10, 12, 26, 0.6)" : "rgba(255,255,255,0.6)",
      text: isDark ? "#EAEAF8" : "#1a1a1f",
      subtext: isDark ? "#AAB1D6" : "#4b4f6b",
      accent: "#4dabf7",
      border: isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)",
      shadow: isDark ? "0 10px 30px rgba(0,0,0,0.35)" : "0 10px 30px rgba(0,0,0,0.1)",
      card: isDark ? "rgba(18, 20, 42, 0.7)" : "rgba(255,255,255,0.75)",
    };
  }, [dark]);

  const appStyle = {
    minHeight: "100vh",
    color: palette.text,
  };

  const mainStyle = {
    width: "min(1100px, 92%)",
    margin: "0 auto",
    paddingBottom: "120px",
  };

  const sectionStyle = {
    padding: "80px 0 40px",
  };

  const heroStyle = {
    ...sectionStyle,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    paddingTop: "120px",
    paddingBottom: "120px",
  };

  const titleStyle = {
    fontSize: "clamp(32px, 6vw, 56px)",
    margin: 0,
    letterSpacing: "0.5px",
    textShadow: "0 6px 20px rgba(0,0,0,0.35)",
  };

  const subtitleStyle = {
    marginTop: "12px",
    maxWidth: "850px",
    lineHeight: 1.6,
    color: palette.subtext,
    fontSize: "clamp(14px, 2.5vw, 18px)",
  };

  const ctaStyle = {
    marginTop: "22px",
    display: "inline-block",
    padding: "12px 18px",
    borderRadius: "12px",
    background: palette.accent,
    color: "#fff",
    fontWeight: 700,
    textDecoration: "none",
    boxShadow: palette.shadow,
  };

  const h2Style = {
    fontSize: "clamp(22px, 4vw, 32px)",
    margin: "0 0 14px 0",
  };

  const panelStyle = {
    background: palette.card,
    border: `1px solid ${palette.border}`,
    borderRadius: "16px",
    padding: "16px",
    boxShadow: palette.shadow,
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "16px",
  };

  // Back-to-top button visibility
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const topBtnStyle = {
    position: "fixed",
    right: "18px",
    bottom: "18px",
    padding: "10px 12px",
    borderRadius: "999px",
    border: `1px solid ${palette.border}`,
    background: palette.card,
    color: palette.text,
    boxShadow: palette.shadow,
    cursor: "pointer",
    opacity: showTop ? 1 : 0,
    transform: `translateY(${showTop ? 0 : 12}px)`,
    transition: "opacity .25s ease, transform .25s ease",
    zIndex: 999,
  };

  return (
    <div style={appStyle}>
      {/* Animated starfield background */}
      <StarfieldCanvas />

      {/* Navbar (inline-styled component you already have) */}
      <Navbar dark={dark} setDark={setDark} />

      {/* Main content */}
      <main style={mainStyle}>
        {/* Hero */}
        <section id="home" style={heroStyle}>
          <h1 style={titleStyle}>Space Explorer</h1>
          <p style={subtitleStyle}>
            Explore the cosmos with real NASA data, interactive planet orbits, upcoming
            rocket launches, and a fun space quiz — all built with React, HTML, CSS, and JS.
          </p>
          <a href="#apod" style={ctaStyle}>Start Exploring →</a>
        </section>

        {/* APOD */}
        <section id="apod" style={sectionStyle}>
          <h2 style={h2Style}>NASA Astronomy Picture of the Day</h2>
          <div style={panelStyle}>
            <APOD />
          </div>
        </section>

        {/* Solar System */}
        <section id="solar" style={sectionStyle}>
          <h2 style={h2Style}>Solar System Explorer</h2>
          <div style={{ ...panelStyle, padding: 0 }}>
            <SolarSystem />
          </div>
        </section>

       
        {/* Launches */}
        <section id="launches" style={sectionStyle}>
          <h2 style={h2Style}>Upcoming Launches</h2>
          <div style={{ ...gridStyle }}>
            {/* LaunchTracker already renders multiple cards; wrap in a panel for consistency */}
            <div style={panelStyle}>
              <LaunchTracker />
            </div>
          </div>
        </section>

        {/* Quiz */}
        <section id="quiz" style={sectionStyle}>
          <h2 style={h2Style}>Space Quiz</h2>
          <div style={panelStyle}>
            <Quiz />
          </div>
        </section>
      </main>

      {/* Footer (inline-styled component you already have) */}
      <Footer />

      {/* Back to top */}
      <button
        title="Back to top"
        aria-label="Back to top"
        style={topBtnStyle}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </div>
  );
}
