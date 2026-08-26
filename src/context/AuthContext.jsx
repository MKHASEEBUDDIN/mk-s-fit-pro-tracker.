import React, { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, updateProfile, GoogleAuthProvider, signInWithPopup, sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase/config";
import { createUserProfile, getUserProfile, seedDefaultNotifications } from "../services/firestoreService";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);       // real firebase.auth() user object
  const [profile, setProfile] = useState(null);  // real Firestore /users/{uid} document
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Real listener — fires whenever Firebase's auth state changes,
    // including automatically on page reload if a session cookie exists.
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      setUser(fbUser);
      if (fbUser) {
        const p = await getUserProfile(fbUser.uid);
        setProfile(p);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  async function register({ name, email, password, age, gender, height, weight, level, goal }) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    const newProfile = {
      name, email, age: Number(age) || null, gender, height: Number(height) || null,
      weight: Number(weight) || null, level: level || "Beginner", goal: goal || "General Fitness",
      role: "user", plan: "FREE",
    };
    await createUserProfile(cred.user.uid, newProfile);
    await seedDefaultNotifications(cred.user.uid);
    setProfile({ id: cred.user.uid, ...newProfile });
    return cred.user;
  }

  async function login(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const p = await getUserProfile(cred.user.uid);
    setProfile(p);
    return cred.user;
  }

  async function loginWithGoogle() {
    const cred = await signInWithPopup(auth, new GoogleAuthProvider());
    let p = await getUserProfile(cred.user.uid);
    if (!p) {
      // First-time Google sign-in — create a matching Firestore profile.
      const newProfile = {
        name: cred.user.displayName || "Athlete", email: cred.user.email,
        role: "user", plan: "FREE", goal: "General Fitness", level: "Beginner",
      };
      await createUserProfile(cred.user.uid, newProfile);
      await seedDefaultNotifications(cred.user.uid);
      p = { id: cred.user.uid, ...newProfile };
    }
    setProfile(p);
    return cred.user;
  }

  const logout = () => signOut(auth);
  const resetPassword = (email) => sendPasswordResetEmail(auth, email);

  async function refreshProfile() {
    if (user) setProfile(await getUserProfile(user.uid));
  }

  const value = { user, profile, loading, register, login, loginWithGoogle, logout, resetPassword, refreshProfile, setProfile };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
