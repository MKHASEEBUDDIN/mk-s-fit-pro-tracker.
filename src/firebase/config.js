// Firebase initialization — reads your real project credentials from .env
// Copy .env.example to .env and fill these in from your Firebase Console:
// Project Settings → General → Your apps → SDK setup and configuration
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const missing = Object.entries(firebaseConfig).filter(([, v]) => !v).map(([k]) => k);
export const isFirebaseConfigured = missing.length === 0;

if (!isFirebaseConfigured) {
  // Loud, not silent — a half-configured Firebase app fails in confusing ways otherwise.
  console.error(
    `[Firebase] Missing config values: ${missing.join(", ")}. ` +
    `Copy .env.example to .env and fill in your real Firebase project credentials, then restart 'npm run dev'.`
  );
}

// Only actually initialize Firebase (which can throw or hang on bad config)
// when the config looks complete. main.jsx checks isFirebaseConfigured first
// and shows a setup screen instead of mounting the app when it's false —
// this is what prevents a blank white page when .env isn't filled in yet.
export const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
export const auth = isFirebaseConfigured ? getAuth(app) : null;
export const db = isFirebaseConfigured ? getFirestore(app) : null;
export const storage = isFirebaseConfigured ? getStorage(app) : null;
