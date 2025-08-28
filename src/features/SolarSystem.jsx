// src/features/SolarSystem.jsx
import React, { useState } from "react";
import { PLANETS } from "../data/planets";

export default function SolarSystem() {
  const [selectedPlanet, setSelectedPlanet] = useState(null);

  const cardStyle = {
    background: "#0f054d1a",
    padding: "20px",
    borderRadius: "15px",
    textAlign: "center",
    cursor: "pointer",
    transition: "transform 0.3s, box-shadow 0.3s",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    padding: "20px",
  };

  const imgStyle = {
    width: "100px",
    height: "100px",
    borderRadius: "80%",
    objectFit: "cover",
    marginBottom: "10px",
    border: "2px solid white",
  };

  const modalStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.8)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  };

  const modalContentStyle = {
    background: "#1c1c1c",
    padding: "20px",
    borderRadius: "15px",
    textAlign: "center",
    maxWidth: "350px", // smaller modal
    color: "white",
    position: "relative",
    boxShadow: "0 6px 15px rgba(0,0,0,0.6)",
  };

  const closeBtnStyle = {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "30px",
    height: "30px",
    fontSize: "18px",
    cursor: "pointer",
  };

  return (
    <div>
      <h2 style={{ textAlign: "center", margin: "20px", color: "#140246ff" }}>
        🌍 Solar System
      </h2>
      <div style={gridStyle}>
        {PLANETS.map((planet, index) => (
          <div
            key={index}
            style={cardStyle}
            onClick={() => setSelectedPlanet(planet)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0 0 20px rgba(35, 1, 63, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <img src={planet.image} alt={planet.name} style={imgStyle} />
            <h3 style={{ color: "white" }}>{planet.name}</h3>
            <p style={{ color: "#0e012cff" }}>{planet.type}</p>
          </div>
        ))}
      </div>

      {/* Modal for Planet Details */}
      {selectedPlanet && (
        <div style={modalStyle} onClick={() => setSelectedPlanet(null)}>
          <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
            {/* Close button (top-right) */}
            <button
              style={closeBtnStyle}
              onClick={() => setSelectedPlanet(null)}
            >
              ✖
            </button>

            <img
              src={selectedPlanet.image}
              alt={selectedPlanet.name}
              style={{
                width: "120px",
                borderRadius: "50%",
                marginBottom: "15px",
                border: "2px solid #fff",
              }}
            />
            <h2>{selectedPlanet.name}</h2>
            <p>
              <strong>Type:</strong> {selectedPlanet.type}
            </p>
            <p>
              <strong>Orbit:</strong> {selectedPlanet.orbit}
            </p>
            <p>
              <strong>Moons:</strong> {selectedPlanet.moons}
            </p>
            <p>
              <strong>Fact:</strong> {selectedPlanet.fact}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
