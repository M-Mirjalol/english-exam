"use client";

import { quizData } from "@/data/questions";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function Quiz() {
  const searchParams = useSearchParams();
  const level = searchParams.get("level") || "easy";
const questions = [...quizData[level]]
  .sort(() => Math.random() - 0.5)
  .slice(
    0,
    level === "easy" ? 10 :
    level === "medium" ? 20 : 40
  );

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const [timeLeft, setTimeLeft] = useState(
    level === "easy"
      ? 300
      : level === "medium"
      ? 900
      : 2400
  );

  useEffect(() => {
    if (finished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [finished]);

  const current = questions[index];

  const handleAnswer = (option) => {
    if (option === current.answer) {
      setScore((prev) => prev + 1);
    }

    if (index + 1 < questions.length) {
      setIndex((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const percent = (score / questions.length) * 100;

  let band = "4.0";

  if (percent >= 90) band = "8.5";
  else if (percent >= 80) band = "7.5";
  else if (percent >= 70) band = "6.5";
  else if (percent >= 60) band = "6.0";
  else if (percent >= 50) band = "5.5";
  else if (percent >= 40) band = "5.0";

  if (finished) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h1>Result ({level.toUpperCase()})</h1>
        <h2>{score} / {questions.length}</h2>
        <p>Band Score: <b>{band}</b></p>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h2>{level.toUpperCase()} QUIZ</h2>

      <div style={{
        fontSize: "22px",
        color: "#fbbf24",
        marginBottom: "20px"
      }}>
        ⏱ {Math.floor(timeLeft / 60)}:
        {(timeLeft % 60).toString().padStart(2, "0")}
      </div>

      <div style={{
        width: "100%",
        maxWidth: "500px",
        background: "#334155",
        height: "12px",
        borderRadius: "10px",
        margin: "20px auto"
      }}>
        <div
          style={{
            width: `${((index + 1) / questions.length) * 100}%`,
            height: "100%",
            background: "#22c55e",
            borderRadius: "10px"
          }}
        />
      </div>

      <p>
        Question {index + 1} / {questions.length}
      </p>

      <h3>{current.question}</h3>

      {current.options.map((opt, i) => (
        <button
          key={i}
          onClick={() => handleAnswer(opt)}
          style={{
            display: "block",
            margin: "10px auto",
            padding: "10px 20px",
            width: "250px"
          }}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}