import React from "react";

export function SetupNeeded() {
  const vars = [
    "VITE_FIREBASE_API_KEY", "VITE_FIREBASE_AUTH_DOMAIN", "VITE_FIREBASE_PROJECT_ID",
    "VITE_FIREBASE_STORAGE_BUCKET", "VITE_FIREBASE_MESSAGING_SENDER_ID", "VITE_FIREBASE_APP_ID",
  ];
  return (
    <div style={{
      minHeight: "100vh", background: "#0A0B0D", color: "#F4F5F3",
      fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center",
      justifyContent: "center", padding: 24,
    }}>
      <div style={{ maxWidth: 640 }}>
        <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 8, fontFamily: "'Space Grotesk', sans-serif" }}>
          Firebase isn't configured yet
        </div>
        <div style={{ color: "#9AA1AC", fontSize: 14, marginBottom: 20, lineHeight: 1.7 }}>
          This is expected on first run — it means <code>npm run dev</code> is working correctly,
          the app just can't reach a Firebase project yet. Nothing rendered further because
          there's nothing to render without it (login/signup need a real backend to talk to).
        </div>
        <div style={{ background: "#131518", border: "1px solid #262A31", borderRadius: 16, padding: 20, marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>To fix it:</div>
          <ol style={{ color: "#9AA1AC", fontSize: 13, lineHeight: 2, paddingLeft: 18 }}>
            <li>Create a project at <span style={{ color: "#C6FF3D" }}>console.firebase.google.com</span></li>
            <li>Add a Web app to it, copy the config values it shows you</li>
            <li>In this project folder, run: <code style={{ color: "#FF7A45" }}>cp .env.example .env</code></li>
            <li>Paste your real values into <code style={{ color: "#FF7A45" }}>.env</code></li>
            <li>Stop the dev server (Ctrl+C) and run <code style={{ color: "#FF7A45" }}>npm run dev</code> again — Vite only reads <code>.env</code> on startup</li>
          </ol>
        </div>
        <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 6 }}>Currently missing:</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {vars.map(v => (
            <span key={v} style={{ fontSize: 11, border: "1px solid #262A31", borderRadius: 999, padding: "4px 10px", color: "#FF7A45" }}>{v}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
