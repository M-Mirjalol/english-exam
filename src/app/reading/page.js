"use client";

import { useState, useEffect } from "react";
import { readingData } from "@/data/reading";

export default function Reading() {
  const passages = readingData.full;

  const allQuestions = passages.flatMap((p) => p.questions);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // ⏱ TIMER (60 MIN = 3600 sec)
  const [timeLeft, setTimeLeft] = useState(60 * 60);

  useEffect(() => {
    if (finished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setFinished(true); // time tugasa exam tugaydi
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [finished]);

  const current = allQuestions[index];

  const currentPassage = passages.find((p) =>
    p.questions.includes(current)
  );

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
  else if (percent >= 40) band = "5.0";

  if (finished) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h1>📊 IELTS Reading Result</h1>
        <h2>{score} / {allQuestions.length}</h2>
        <p>Band Score: <b>{band}</b></p>
      </div>
    );
  }

  return (
    <div style={{
      display: "flex",
      gap: "20px",
      padding: "20px",
      fontFamily: "sans-serif",
      background: "#0f172a",
      color: "white",
      minHeight: "100vh"
    }}>

      {/* ⏱ TIMER BAR */}
      <div style={{
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        background: "#0f172a",
        padding: "12px",
        fontSize: "18px",
        color: "#fbbf24",
        textAlign: "center",
        borderBottom: "1px solid #334155",
        zIndex: 1000
      }}>
        ⏱ Time Left: {Math.floor(timeLeft / 60)}:
        {(timeLeft % 60).toString().padStart(2, "0")}
      </div>

      {/* PASSAGE */}
      <div style={{
        width: "50%",
        background: "#1e293b",
        padding: "20px",
        borderRadius: "10px",
        height: "85vh",
        overflowY: "auto",
        marginTop: "50px"
      }}>
        <h2>{currentPassage?.title}</h2>
        <p>{currentPassage?.text}</p>
      </div>

      {/* QUESTIONS */}
      <div style={{
        width: "50%",
        background: "#111827",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "50px"
      }}>
        <h3>Question {index + 1} / {allQuestions.length}</h3>

        <p style={{ marginBottom: "15px" }}>
          {current.question}
        </p>

        {current.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(opt)}
            style={{
              display: "block",
              width: "100%",
              marginBottom: "10px",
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