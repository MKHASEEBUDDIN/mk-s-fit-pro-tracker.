import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ErrorBoundary } from "./ErrorBoundary.jsx";
import { SetupNeeded } from "./SetupNeeded.jsx";
import { isFirebaseConfigured } from "./firebase/config.js";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

// If .env hasn't been filled in yet, show a clear setup screen instead of
// mounting the full app (which would otherwise fail confusingly since every
// page depends on a working Firebase connection).
if (!isFirebaseConfigured) {
  root.render(
    <React.StrictMode>
      <SetupNeeded />
    </React.StrictMode>
  );
} else {
  root.render(
    <React.StrictMode>
      <ErrorBoundary>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ErrorBoundary>
    </React.StrictMode>
  );
}
