"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div style={styles.container}>

      {/* HEADER */}
      <h1 style={styles.title}>🎓 IELTS Practice Hub</h1>
      <p style={styles.subtitle}>
        Master Reading • Listening • Writing • Quiz
      </p>

      {/* BUTTONS */}
      <div style={styles.grid}>

        <Link href="/mock">
          <button style={{ ...styles.btn, background: "#6366f1" }}>
            🏆 Full Mock Exam
          </button>
        </Link>

        <Link href="/quiz">
          <button style={{ ...styles.btn, background: "#22c55e" }}>
            🧠 Quiz
          </button>
        </Link>

        <Link href="/reading">
          <button style={{ ...styles.btn, background: "#3b82f6" }}>
            📚 Reading
          </button>
        </Link>

        <Link href="/listening">
          <button style={{ ...styles.btn, background: "#f97316" }}>
            🎧 Listening
          </button>
        </Link>

        <Link href="/writing">
          <button style={{ ...styles.btn, background: "#a855f7" }}>
            ✍️ Writing
          </button>
        </Link>

      </div>

      {/* FOOTER */}
      <p style={styles.footer}>
        🚀 Train daily • Improve IELTS band score
      </p>

    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "sans-serif",
    padding: "20px",
    textAlign: "center"
  },

  title: {
    fontSize: "40px",
    fontWeight: "bold",
    marginBottom: "10px"
  },

  subtitle: {
    color: "#94a3b8",
    marginBottom: "30px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "15px",
    width: "100%",
    maxWidth: "320px"
  },

  btn: {
    padding: "14px 20px",
    border: "none",
    borderRadius: "12px",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    width: "100%",
    transition: "0.2s"
  },

  footer: {
    marginTop: "30px",
    fontSize: "13px",
    color: "#64748b"
  }
};