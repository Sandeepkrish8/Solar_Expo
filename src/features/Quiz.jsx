import React, { useState, useEffect } from "react";

const QUESTIONS = [
  {
    q: "Which planet has the most moons?",
    options: ["Earth", "Mars", "Jupiter", "Mercury"],
    a: 2,
  },
  { q: "What is the hottest planet?", options: ["Venus", "Mercury", "Mars", "Neptune"], a: 0 },
  { q: "The Sun is a…", options: ["Planet", "Comet", "Star", "Galaxy"], a: 2 },
  { q: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Saturn", "Uranus"], a: 0 },
  { q: "What galaxy do we live in?", options: ["Andromeda", "Messier 87", "Milky Way", "Sombrero"], a: 2 },
  { q: "Which planet is famous for its rings?", options: ["Saturn", "Jupiter", "Neptune", "Uranus"], a: 0 },
  { q: "Which planet rotates on its side?", options: ["Uranus", "Earth", "Mars", "Venus"], a: 0 },
  { q: "Which planet has the strongest winds?", options: ["Neptune", "Jupiter", "Saturn", "Mars"], a: 0 },
];

export default function Quiz() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState(() => Number(localStorage.getItem("bestScore") || 0));

  const current = QUESTIONS[i];

  function choose(idx) {
    if (idx === current.a) setScore((s) => s + 1);
    if (i + 1 < QUESTIONS.length) setI((x) => x + 1);
    else setDone(true);
  }

  useEffect(() => {
    if (done && score > best) {
      setBest(score);
      localStorage.setItem("bestScore", String(score));
    }
  }, [done]);

  const cardStyle = {
    maxWidth: "500px",
    margin: "30px auto",
    background: "#1e1e2f",
    padding: "25px",
    borderRadius: "15px",
    color: "#fff",
    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const questionStyle = {
    fontSize: "1.3rem",
    marginBottom: "20px",
    fontWeight: "500",
  };

  const optionsStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: "15px",
    marginTop: "15px",
  };

  const optionBtnStyle = {
    padding: "10px 15px",
    borderRadius: "12px",
    border: "1px solid #555",
    background: "#2b2b3f",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "500",
    transition: "0.3s",
  };

  const optionBtnHover = (e) => {
    e.currentTarget.style.background = "#4dabf7";
    e.currentTarget.style.color = "#000";
    e.currentTarget.style.transform = "scale(1.05)";
  };

  const optionBtnOut = (e) => {
    e.currentTarget.style.background = "#2b2b3f";
    e.currentTarget.style.color = "#fff";
    e.currentTarget.style.transform = "scale(1)";
  };

  const resultStyle = {
    textAlign: "center",
    padding: "20px",
    borderRadius: "15px",
    background: "#0b0b2a",
    color: "#fff",
    boxShadow: "0 6px 15px rgba(0,0,0,0.4)",
  };

  const playAgainBtn = {
    marginTop: "15px",
    padding: "10px 20px",
    borderRadius: "12px",
    border: "none",
    background: "#ffd700",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <div style={cardStyle}>
      {!done ? (
        <>
          <p style={{ marginBottom: "10px", color: "#aaa" }}>
            Question {i + 1} of {QUESTIONS.length}
          </p>
          <h3 style={questionStyle}>{current.q}</h3>
          <div style={optionsStyle}>
            {current.options.map((opt, idx) => (
              <button
                key={idx}
                style={optionBtnStyle}
                onClick={() => choose(idx)}
                onMouseEnter={optionBtnHover}
                onMouseLeave={optionBtnOut}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div style={resultStyle}>
          <h2>Quiz Finished! 🎉</h2>
          <p>
            Your score: {score} / {QUESTIONS.length}
          </p>
          <p>Best score: {best}</p>
          <button
            style={playAgainBtn}
            onClick={() => {
              setI(0);
              setScore(0);
              setDone(false);
            }}
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
