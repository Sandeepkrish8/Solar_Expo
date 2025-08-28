// src/features/APOD.jsx
import React, { useEffect, useState } from "react";

export default function APOD() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const key = import.meta.env.VITE_NASA_KEY || "yKEDnUD7LLDM4nqi6SgL4KvEpBixKaYpOdCNRw1f";
    const url = `https://api.nasa.gov/planetary/apod?api_key=${key}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch APOD");
        return res.json();
      })
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <p style={{ textAlign: "center", color: "#fff", fontSize: "18px" }}>
        Loading today&apos;s Astronomy Picture of the Day…
      </p>
    );

  if (error)
    return (
      <p style={{ textAlign: "center", color: "red", fontSize: "18px" }}>
        {String(error)}
      </p>
    );

  if (!data) return null;

  return (
    <article
      style={{
        background: "#0b0c1a",
        color: "#fff",
        padding: "20px",
        borderRadius: "15px",
        maxWidth: "800px",
        margin: "20px auto",
        boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
        textAlign: "center",
        position: "relative",
      }}
    >
      <h2 style={{ marginBottom: "10px", color: "#ffdd00" }}>
        🌌 {data.title}
      </h2>
      <p style={{ color: "#ccc", marginBottom: "20px" }}>{data.date}</p>

      {data.media_type === "image" ? (
        <img
          src={data.url}
          alt={data.title}
          style={{
            width: "100%",
            maxHeight: "450px",
            objectFit: "cover",
            borderRadius: "12px",
            marginBottom: "20px",
            boxShadow: "0 0 30px 15px rgba(255, 215, 0, 0.5)",
            animation: "glow 2s infinite alternate",
          }}
        />
      ) : (
        <iframe
          src={data.url}
          title={data.title}
          style={{
            width: "100%",
            height: "450px",
            borderRadius: "12px",
            marginBottom: "20px",
          }}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}

      <p style={{ lineHeight: "1.6", fontSize: "16px", color: "#ddd" }}>
        {data.explanation}
      </p>

      {/* Glow Animation Keyframes */}
      <style>
        {`
          @keyframes glow {
            from { box-shadow: 0 0 30px 15px rgba(255, 215, 0, 0.5); }
            to { box-shadow: 0 0 50px 25px rgba(255, 215, 0, 0.8); }
          }
        `}
      </style>
    </article>
  );
}
