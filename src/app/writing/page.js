"use client";

import { useState } from "react";

export default function Writing() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

const checkWriting = async () => {
  setLoading(true);

  const res = await fetch("/api/writing", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text })
  });

  const data = await res.json();
  setResult(data.result);

  setLoading(false);
};

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>✍️ IELTS Writing AI Checker</h1>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your essay..."
        style={{
          width: "100%",
          height: "200px",
          marginTop: "10px"
        }}
      />

      <button
        onClick={checkWriting}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          background: "#22c55e",
          color: "white",
          border: "none",
          borderRadius: "8px"
        }}
      >
        {loading ? "Checking..." : "Check Writing"}
      </button>

      <pre style={{ marginTop: 20, whiteSpace: "pre-wrap" }}>
        {result}
      </pre>
    </div>
  );
}