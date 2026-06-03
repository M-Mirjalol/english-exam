"use client";

import Link from "next/link";

export default function Mock() {
  return (
    <div style={{
      background: "#0f172a",
      minHeight: "100vh",
      color: "white",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "sans-serif",
      gap: "20px"
    }}>

      <h1>🏆 IELTS Mock Exam</h1>
      <p>Choose exam type</p>

      <Link href="/reading">
        <button style={btn}>📚 Reading (60 min)</button>
      </Link>

      <Link href="/listening">
        <button style={btn}>🎧 Listening (30 min)</button>
      </Link>

      <Link href="/writing">
        <button style={btn}>✍️ Writing</button>
      </Link>

    </div>
  );
}

const btn = {
  padding: "15px 25px",
  fontSize: "16px",
  background: "#3b82f6",
  border: "none",
  borderRadius: "10px",
  color: "white",
  cursor: "pointer"
};