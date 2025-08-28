import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#0a0a1a",
        color: "#ccc",
        textAlign: "center",
        padding: "15px 20px",
        fontSize: "14px",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        marginTop: "30px",
      }}
    >
      <p style={{ margin: 0 }}>
        Built for portfolio & interviews —{" "}
        <a
          href="https://api.nasa.gov/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#58a6ff", textDecoration: "none", margin: "0 5px" }}
        >
          NASA APIs
        </a>
        ,
        <a
          href="https://thespacedevs.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#58a6ff", textDecoration: "none", margin: "0 5px" }}
        >
          Launch Library
        </a>
      </p>
    </footer>
  );
}
