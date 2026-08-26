// Real Firestore read/write functions. No mock data, no local state —
// every function here performs an actual network call to your Firestore database.
import {
  doc, getDoc, setDoc, updateDoc, deleteDoc, collection, addDoc, query,
  where, orderBy, limit, getDocs, serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";

/* ---------------------------- USERS / PROFILE --------------------------- */

export async function createUserProfile(uid, data) {
  await setDoc(doc(db, "users", uid), {
    ...data,
    role: data.role || "user",
    createdAt: serverTimestamp(),
  });
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function updateUserProfile(uid, data) {
  await updateDoc(doc(db, "users", uid), { ...data, updatedAt: serverTimestamp() });
}

/* ------------------------------- WORKOUTS -------------------------------- */

export async function logWorkoutCompletion(uid, workout) {
  return addDoc(collection(db, "workoutHistory"), {
    userId: uid,
    workoutId: workout.id,
    title: workout.title,
    duration: workout.duration,
    calories: workout.kcal,
    exerciseCount: workout.ex?.length || 0,
    completedAt: serverTimestamp(),
  });
}

export async function getWorkoutHistory(uid, take = 30) {
  const q = query(
    collection(db, "workoutHistory"),
    where("userId", "==", uid),
    orderBy("completedAt", "desc"),
    limit(take)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

/* -------------------------------- PROGRESS ------------------------------- */

export async function addProgressEntry(uid, entry) {
  return addDoc(collection(db, "progress"), {
    userId: uid,
    ...entry, // { weight, bmi, bodyFat, muscleMass }
    date: serverTimestamp(),
  });
}

export async function getProgressHistory(uid, take = 60) {
  const q = query(
    collection(db, "progress"),
    where("userId", "==", uid),
    orderBy("date", "desc"),
    limit(take)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() })).reverse();
}

export async function addMeasurement(uid, measurement) {
  return addDoc(collection(db, "measurements"), { userId: uid, ...measurement, date: serverTimestamp() });
}
export async function getMeasurements(uid) {
  const q = query(collection(db, "measurements"), where("userId", "==", uid), orderBy("date", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
export async function deleteMeasurement(id) {
  await deleteDoc(doc(db, "measurements", id));
}

/* --------------------------------- WATER --------------------------------- */

function todayKey() {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

export async function getWaterToday(uid) {
  const id = `${uid}_${todayKey()}`;
  const snap = await getDoc(doc(db, "water", id));
  return snap.exists() ? snap.data().glasses : 0;
}

export async function setWaterToday(uid, glasses) {
  const id = `${uid}_${todayKey()}`;
  await setDoc(doc(db, "water", id), { userId: uid, date: todayKey(), glasses, target: 8 }, { merge: true });
}

/* ------------------------------- NUTRITION -------------------------------- */

export async function addFoodEntry(uid, meal, food) {
  return addDoc(collection(db, "nutrition"), {
    userId: uid, date: todayKey(), meal, ...food, loggedAt: serverTimestamp(),
  });
}
export async function getNutritionToday(uid) {
  const q = query(
    collection(db, "nutrition"),
    where("userId", "==", uid),
    where("date", "==", todayKey())
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
export async function deleteFoodEntry(id) {
  await deleteDoc(doc(db, "nutrition", id));
}

/* ----------------------------- NOTIFICATIONS ------------------------------ */

export async function getNotifications(uid) {
  const q = query(collection(db, "notifications"), where("userId", "==", uid), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
export async function seedDefaultNotifications(uid) {
  const existing = await getNotifications(uid);
  if (existing.length) return;
  const defaults = [
    { title: "Welcome to MK's Fit-Pro Tracker 🔥", body: "Your account is live. Log your first workout to start your streak." },
    { title: "Set your first goal", body: "Head to Progress to log a starting weight and target." },
  ];
  for (const n of defaults) {
    await addDoc(collection(db, "notifications"), { userId: uid, ...n, read: false, createdAt: serverTimestamp() });
  }
}
export async function markNotificationRead(id, read = true) {
  await updateDoc(doc(db, "notifications", id), { read });
}
export async function deleteNotification(id) {
  await deleteDoc(doc(db, "notifications", id));
}

/* ----------------------------- SUBSCRIPTION -------------------------------- */

export async function updateSubscription(uid, plan) {
  await setDoc(doc(db, "subscriptions", uid), {
    userId: uid, plan, status: "active", updatedAt: serverTimestamp(),
  }, { merge: true });
  await updateUserProfile(uid, { plan });
}
export async function getSubscription(uid) {
  const snap = await getDoc(doc(db, "subscriptions", uid));
  return snap.exists() ? snap.data() : { plan: "FREE", status: "active" };
}

/* -------------------------------- ADMIN ------------------------------------ */

export async function getAllUsers(take = 100) {
  const q = query(collection(db, "users"), orderBy("createdAt", "desc"), limit(take));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
export async function setUserStatus(uid, status) {
  await updateDoc(doc(db, "users", uid), { status });
}
export async function deleteUserRecord(uid) {
  // Deletes the Firestore profile only. Deleting the actual Firebase Auth
  // account requires the Admin SDK on a trusted server (see README) —
  // client apps cannot delete other users' auth accounts directly.
  await deleteDoc(doc(db, "users", uid));
}

/* -------------------------------- TRAINER ----------------------------------- */

export async function getClientsForTrainer(trainerUid) {
  const q = query(collection(db, "users"), where("trainerId", "==", trainerUid));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
export async function assignTrainer(clientUid, trainerUid) {
  await updateDoc(doc(db, "users", clientUid), { trainerId: trainerUid });
}
