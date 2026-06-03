"use client";

import { useState, useEffect } from "react";
import { listeningData } from "@/data/listening";

export default function Listening() {
  const sections = listeningData.full;

  const allQuestions = sections.flatMap((s) => s.questions);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // ⏱ TIMER (30 min listening)
  const [timeLeft, setTimeLeft] = useState(30 * 60);

  useEffect(() => {
    if (finished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [finished]);

  const current = allQuestions[index];

  const handleAnswer = (opt) => {
    if (opt === current.answer) {
      setScore((prev) => prev + 1);
    }

    if (index + 1 < allQuestions.length) {
      setIndex((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const percent = (score / allQuestions.length) * 100;

  let band = "5.0";
  if (percent >= 90) band = "8.5";
  else if (percent >= 80) band = "7.5";
  else if (percent >= 70) band = "6.5";
  else if (percent >= 60) band = "6.0";
  else if (percent >= 50) band = "5.5";

  if (finished) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h1>🎧 Listening Result</h1>
        <h2>{score} / {allQuestions.length}</h2>
        <p>Band Score: <b>{band}</b></p>
      </div>
    );
  }

  const currentSection = sections.find((s) =>
    s.questions.includes(current)
  );

  return (
    <div style={{
      background: "#0f172a",
      color: "white",
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "sans-serif"
    }}>

      {/* TIMER */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        background: "#111827",
        padding: "10px",
        textAlign: "center",
        color: "#fbbf24"
      }}>
        ⏱ {Math.floor(timeLeft / 60)}:
        {(timeLeft % 60).toString().padStart(2, "0")}
      </div>

      {/* SECTION */}
      <div style={{
        marginTop: "60px",
        background: "#1e293b",
        padding: "15px",
        borderRadius: "10px"
      }}>
        <h2>{currentSection?.title}</h2>

        <audio controls style={{ width: "100%" }}>
          <source src={currentSection?.audio} type="audio/mp3" />
        </audio>
      </div>

      {/* QUESTION */}
      <div style={{
        marginTop: "20px",
        background: "#111827",
        padding: "20px",
        borderRadius: "10px"
      }}>
        <h3>Question {index + 1} / {allQuestions.length}</h3>

        <p>{current.question}</p>

        {current.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(opt)}
            style={{
              display: "block",
              width: "100%",
              margin: "10px 0",
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer"
            }}
          >
            {opt}
          </button>
        ))}
      </div>

    </div>
  );
}