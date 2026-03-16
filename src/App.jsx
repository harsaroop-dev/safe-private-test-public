import React from "react";

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "#10b981",
        fontFamily: "system-ui, sans-serif",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "4rem", margin: "0 0 20px 0" }}>
        🚀 IT IS ALIVE!
      </h1>
      <h2 style={{ color: "#f8fafc" }}>
        Continuous Deployment is 100% Working.
      </h2>
      <p style={{ color: "#94a3b8", marginTop: "20px", fontSize: "1.2rem" }}>
        I pushed this code to GitHub, and my AWS server built and deployed it
        completely in the background.
      </p>
      <div
        style={{
          marginTop: "40px",
          padding: "10px 20px",
          backgroundColor: "#1e293b",
          borderRadius: "8px",
          color: "#38bdf8",
        }}
      >
        <strong>Version 2.0 - Auto-Deployed via Better-Vercel</strong>
      </div>
    </div>
  );
}

export default App;
