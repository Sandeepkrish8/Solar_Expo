// src/features/LaunchTracker.jsx
import React, { useEffect, useState } from "react";

// Utility to format countdown
export function fmtCountdown(target) {
  const diff = target - new Date();
  if (diff <= 0) return "0d 0h 0m 0s";
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return `${d}d ${h}h ${m}m ${s}s`;
}

export default function LaunchTracker() {
  const [launches, setLaunches] = useState([]);
  const [error, setError] = useState(null);
  const [, force] = useState(0);

  // Fallback static data
  const fallbackLaunches = [
    {
      id: "1",
      name: "Falcon 9 - Starlink",
      net: new Date(Date.now() + 86400000).toISOString(),
      pad: { name: "Cape Canaveral LC-40" },
      launch_service_provider: { name: "SpaceX" },
      image: "https://spacex.com/static/images/falcon9.jpg",
      url: "https://www.spacex.com/launches/",
    },
    {
      id: "2",
      name: "Artemis I",
      net: new Date(Date.now() + 172800000).toISOString(),
      pad: { name: "Kennedy Space Center LC-39B" },
      launch_service_provider: { name: "NASA" },
      image: "https://www.nasa.gov/sites/default/files/thumbnails/image/artemis-i.jpg",
      url: "https://www.nasa.gov/artemis-1",
    },
  ];

  // Fetch launches with CORS proxy
  useEffect(() => {
    const url =
      "https://api.allorigins.win/raw?url=" +
      encodeURIComponent(
        "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=5"
      );

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`Failed to fetch launches (${r.status})`);
        return r.json();
      })
      .then((json) => setLaunches(json.results || fallbackLaunches))
      .catch((err) => {
        console.error("Launch fetch error:", err);
        setError("Failed to fetch launches. Showing fallback data.");
        setLaunches(fallbackLaunches);
      });
  }, []);

  // Countdown refresh every second
  useEffect(() => {
    const id = setInterval(() => force((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // ----- Styles -----
  const solarStyle = {
    position: "relative",
    width: "100%",
    height: "200px",
    marginBottom: "40px",
    background: "radial-gradient(circle at center, #140246, #000)",
    borderRadius: "12px",
    overflow: "hidden",
  };

  const sunStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "50px",
    height: "50px",
    background: "gold",
    borderRadius: "50%",
    transform: "translate(-50%, -50%)",
    boxShadow: "0 0 30px 10px gold",
    zIndex: 2,
  };

  const orbitStyle = (radius, idx) => ({
    position: "absolute",
    top: "50%",
    left: "50%",
    width: `${radius * 2}px`,
    height: `${radius * 2}px`,
    border: "1px dashed rgba(255,255,255,0.2)",
    borderRadius: "50%",
    transform: `translate(-50%, -50%) rotate(${(Date.now() / 50 + idx * 30) % 360}deg)`,
  });

  const planetStyle = (radius, color, size) => ({
    position: "absolute",
    top: "50%",
    left: "50%",
    width: `${size}px`,
    height: `${size}px`,
    background: color,
    borderRadius: "50%",
    transform: `translate(${radius}px, -50%)`,
    boxShadow: `0 0 8px ${color}`,
  });

  const listStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    padding: "0 20px 20px 20px",
  };

  const cardStyle = {
    background: "#0b0b2aff",
    color: "#fff",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.5)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  };

  const hoverCard = (e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.7)";
  };
  const leaveCard = (e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.5)";
  };

  const imgStyle = { width: "100%", borderRadius: "12px", marginTop: "10px", objectFit: "cover" };
  const countdownStyle = { fontSize: "1.1rem", fontWeight: "bold", margin: "10px 0", color: "#ffd700" };

  // Colors and sizes for solar system planets
  const planetsData = [
    { name: "Mercury", radius: 30, color: "#b1a6a4", size: 8 },
    { name: "Venus", radius: 50, color: "#e3c08d", size: 12 },
    { name: "Earth", radius: 70, color: "#4ca5ff", size: 14 },
    { name: "Mars", radius: 90, color: "#c45a3a", size: 10 },
    { name: "Jupiter", radius: 120, color: "#d7a074", size: 20 },
    { name: "Saturn", radius: 150, color: "#dabb8b", size: 18 },
  ];

  return (
    <div>
      {error && <p style={{ color: "#ff6666", textAlign: "center" }}>{error}</p>}

      {/* Mini Animated Solar System */}
      <div style={solarStyle}>
        <div style={sunStyle}></div>
        {planetsData.map((p, idx) => (
          <div key={p.name} style={orbitStyle(p.radius, idx)}>
            <div style={planetStyle(p.radius, p.color, p.size)}></div>
          </div>
        ))}
      </div>

      {/* Launch Cards */}
      <div style={listStyle}>
        {launches.map((l) => {
          const t = new Date(l.net);
          const countdown = fmtCountdown(t);
          const loc = l.pad?.name || l.location || "";
          const provider = l.launch_service_provider?.name || "";

          return (
            <article
              key={l.id}
              style={cardStyle}
              onMouseEnter={hoverCard}
              onMouseLeave={leaveCard}
            >
              <h3>{l.name}</h3>
              <p style={{ color: "#aaa" }}>{provider} • {loc}</p>
              <p><strong>Launch Window:</strong> {t.toLocaleString()}</p>
              <p style={countdownStyle} aria-live="polite">T- {countdown}</p>
              {l.image && <img src={l.image} alt={l.name} style={imgStyle} />}
              {l.url && (
                <p>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-block",
                      marginTop: "10px",
                      padding: "8px 15px",
                      borderRadius: "8px",
                      background: "#4dabf7",
                      color: "#000",
                      textDecoration: "none",
                      fontWeight: "bold",
                    }}
                  >
                    More Details
                  </a>
                </p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
