import React from "react";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    // Always log the full error/stack to the browser console for debugging.
    console.error("[MK Fit-Pro Tracker] Uncaught render error:", error, info?.componentStack);
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{
          minHeight: "100vh", background: "#0A0B0D", color: "#F4F5F3",
          fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center",
          justifyContent: "center", padding: 24,
        }}>
          <div style={{ maxWidth: 640 }}>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
              Something crashed while rendering.
            </div>
            <div style={{ color: "#9AA1AC", fontSize: 14, marginBottom: 16, lineHeight: 1.6 }}>
              This is almost always one of two things: (1) <code>.env</code> is missing or has
              placeholder/incorrect Firebase values, or (2) a Firebase feature used here
              (Email/Password auth, Firestore) hasn't been enabled yet in your Firebase project.
              Check the browser console (F12) for the full stack trace below, and see the README's
              setup steps.
            </div>
            <pre style={{
              background: "#131518", border: "1px solid #262A31", borderRadius: 12,
              padding: 16, fontSize: 12, color: "#FF7A45", overflow: "auto", maxHeight: 240,
            }}>
              {String(this.state.error?.message || this.state.error)}
            </pre>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
