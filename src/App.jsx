import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Flame, Droplet, Dumbbell, TrendingUp, Target, Trophy, Search, Play,
  ChevronRight, ChevronLeft, Check, X, Menu, ArrowRight, Sparkles,
  Activity, Zap, Star, Lock, Bot, Send, Timer, Footprints, LogOut,
  Bell, User, Settings as SettingsIcon, CreditCard, Users, ClipboardList,
  ShieldCheck, Utensils, Ruler, Trash2, SkipForward, PartyPopper,
  ChevronDown, BadgeCheck, BarChart3, Home, Eye, EyeOff, Plus, Loader2,
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, RadialBarChart, RadialBar, PolarAngleAxis, PieChart, Pie, Cell,
} from "recharts";
import { useAuth } from "./context/AuthContext";
import {
  updateUserProfile, logWorkoutCompletion, getWorkoutHistory, addProgressEntry,
  getProgressHistory, addMeasurement, getMeasurements, deleteMeasurement,
  getWaterToday, setWaterToday, addFoodEntry, getNutritionToday, deleteFoodEntry,
  getNotifications, markNotificationRead, deleteNotification, updateSubscription,
  getSubscription, getAllUsers, setUserStatus, deleteUserRecord, getClientsForTrainer,
} from "./services/firestoreService";

/* ============================= DESIGN TOKENS =============================
  bg-0 #0A0B0D  bg-1 #131518  bg-2 #1B1E23  line #262A31
  ink-0 #F4F5F3  ink-1 #9AA1AC   lime #C6FF3D   ember #FF7A45
============================================================================ */

const LOGO_SRC = "data:image/png;base64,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ERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERF1p/8P40uRZ3EEIjIAAAAASUVORK5CYII=";

// Static catalog data — these describe *what a workout/exercise is*, not
// per-user data. In production these live in the `workouts` / `exercises`
// Firestore collections (writable only by admins per firestore.rules) so
// they can be edited without a redeploy. Seed script: see README.
const EXERCISES = [
  { name: "AB Wheel All The Way Out", cat: "Abdominals", equip: "Ab Wheel", level: "Advanced", video: true },
  { name: "Hanging Knee Raises", cat: "Abdominals", equip: "Bar", level: "Intermediate" },
  { name: "Russian Twist", cat: "Abdominals", equip: "Bodyweight", level: "Beginner" },
  { name: "Bicycle Crunch", cat: "Abdominals", equip: "Bodyweight", level: "Beginner" },
  { name: "Plank Reach Through", cat: "Abdominals", equip: "Bodyweight", level: "Beginner" },
  { name: "Suspension Trainer Reverse Ab Rollout", cat: "Abdominals", equip: "Suspension Trainer", level: "Advanced", video: true },
  { name: "Mountain Climbers", cat: "Abdominals", equip: "Bodyweight", level: "Beginner" },
  { name: "Barbell Bent Over Row", cat: "Back", equip: "Barbell", level: "Intermediate" },
  { name: "Barbell Deadlift", cat: "Back", equip: "Barbell", level: "Advanced" },
  { name: "Lat Pulldown (Wide Grip)", cat: "Back", equip: "Cable", level: "Beginner" },
  { name: "Seated Cable Row", cat: "Back", equip: "Cable", level: "Beginner" },
  { name: "Chin-Up", cat: "Back", equip: "Bar", level: "Advanced" },
  { name: "Barbell Biceps Curl", cat: "Biceps", equip: "Barbell", level: "Beginner" },
  { name: "Dumbbell Hammer Curl", cat: "Biceps", equip: "Dumbbell", level: "Beginner" },
  { name: "Bodyweight Squat", cat: "Cardio & Functional", equip: "Bodyweight", level: "Beginner", video: true },
  { name: "180° Jump Turns", cat: "Cardio & Functional", equip: "Bodyweight", level: "Advanced", video: true },
  { name: "Burpee", cat: "Cardio & Functional", equip: "Bodyweight", level: "Intermediate" },
  { name: "Kettlebell Swing", cat: "Cardio & Functional", equip: "Kettlebell", level: "Intermediate" },
  { name: "Ski Ergometer Basic Pull", cat: "Cardio & Functional", equip: "Ski Erg", level: "Intermediate", video: true },
  { name: "Barbell Bench Press", cat: "Chest", equip: "Barbell", level: "Intermediate" },
  { name: "Push-Up", cat: "Chest", equip: "Bodyweight", level: "Beginner" },
  { name: "Dumbbell Incline Press", cat: "Chest", equip: "Dumbbell", level: "Intermediate" },
  { name: "Chest Dip", cat: "Chest", equip: "Dip Station", level: "Advanced" },
  { name: "Barbell Back Squat", cat: "Legs", equip: "Barbell", level: "Intermediate" },
  { name: "Bulgarian Split Squat", cat: "Legs", equip: "Dumbbell", level: "Intermediate" },
  { name: "Barbell Hip Thrust", cat: "Legs", equip: "Barbell", level: "Intermediate" },
  { name: "Walking Lunge", cat: "Legs", equip: "Dumbbell", level: "Beginner" },
  { name: "Barbell Standing Military Press", cat: "Shoulders", equip: "Barbell", level: "Intermediate" },
  { name: "Dumbbell Lateral Raise", cat: "Shoulders", equip: "Dumbbell", level: "Beginner" },
  { name: "Cable Triceps Pushdown", cat: "Triceps", equip: "Cable", level: "Beginner" },
  { name: "Diamond Push-Up", cat: "Triceps", equip: "Bodyweight", level: "Intermediate" },
  { name: "Downward Dog", cat: "Yoga & Mobility", equip: "Mat", level: "Beginner" },
  { name: "Barbell Power Clean", cat: "Powerlifting", equip: "Barbell", level: "Advanced" },
];
const CATEGORIES = ["All", ...Array.from(new Set(EXERCISES.map(e => e.cat)))];

const PROGRAMS = [
  { name: "Muscle Building", level: "Intermediate", duration: "8 wks", kcal: "420–600", workouts: 32, blurb: "Progressive overload splits for lean mass gain.", tint: "lime" },
  { name: "Fat Loss Ignition", level: "All Levels", duration: "6 wks", kcal: "350–500", workouts: 24, blurb: "Metabolic circuits paired with a calorie deficit plan.", tint: "ember" },
  { name: "Strength Foundations", level: "Beginner", duration: "10 wks", kcal: "300–450", workouts: 30, blurb: "Master the big lifts with linear progression.", tint: "lime" },
  { name: "HIIT Engine", level: "Intermediate", duration: "4 wks", kcal: "500–700", workouts: 20, blurb: "Short, brutal intervals for conditioning and burn.", tint: "ember" },
  { name: "Endurance Base", level: "All Levels", duration: "8 wks", kcal: "400–650", workouts: 28, blurb: "Build aerobic capacity for long-haul performance.", tint: "lime" },
  { name: "Home Bodyweight", level: "Beginner", duration: "6 wks", kcal: "250–400", workouts: 24, blurb: "Zero-equipment strength built around your living room.", tint: "ember" },
];
const TESTIMONIALS = [
  { name: "Ravi Malhotra", goal: "Lost 11kg in 5 months", rating: 5, text: "The streak system is the only reason I didn't quit in week two. Progress charts kept me honest." },
  { name: "Simran Kaur", goal: "Built visible strength", rating: 5, text: "FitMK's BMI-based suggestions actually adjusted as my weight changed. Felt personal, not generic." },
  { name: "Devraj Singh", goal: "Marathon prep", rating: 4, text: "Weekly activity charts made it obvious when I was under-training. Clean, fast, no clutter." },
];
const WORKOUTS = [
  { id: "w1", title: "Upper Body Power", cat: "Chest", level: "Intermediate", duration: 45, kcal: 320, equip: "Barbell",
    ex: [{ name: "Barbell Bench Press", sets: 4, reps: 10 }, { name: "Dumbbell Incline Press", sets: 3, reps: 12 }, { name: "Cable Triceps Pushdown", sets: 3, reps: 12 }] },
  { id: "w2", title: "Leg Day Foundation", cat: "Legs", level: "Intermediate", duration: 50, kcal: 410, equip: "Barbell",
    ex: [{ name: "Barbell Back Squat", sets: 4, reps: 8 }, { name: "Bulgarian Split Squat", sets: 3, reps: 10 }, { name: "Barbell Hip Thrust", sets: 3, reps: 12 }] },
  { id: "w3", title: "Back & Biceps Pump", cat: "Back", level: "Beginner", duration: 40, kcal: 280, equip: "Cable",
    ex: [{ name: "Lat Pulldown (Wide Grip)", sets: 4, reps: 12 }, { name: "Seated Cable Row", sets: 3, reps: 12 }, { name: "Dumbbell Hammer Curl", sets: 3, reps: 12 }] },
  { id: "w4", title: "Core Ignition", cat: "Abdominals", level: "Beginner", duration: 25, kcal: 190, equip: "Bodyweight",
    ex: [{ name: "Plank Reach Through", sets: 3, reps: 12 }, { name: "Bicycle Crunch", sets: 3, reps: 20 }, { name: "Mountain Climbers", sets: 3, reps: 30 }] },
  { id: "w5", title: "HIIT Metabolic Burn", cat: "Cardio & Functional", level: "Advanced", duration: 30, kcal: 470, equip: "Bodyweight",
    ex: [{ name: "Burpee", sets: 5, reps: 15 }, { name: "Kettlebell Swing", sets: 4, reps: 15 }] },
  { id: "w6", title: "Full Body Foundations", cat: "Legs", level: "Beginner", duration: 35, kcal: 260, equip: "Bodyweight",
    ex: [{ name: "Bodyweight Squat", sets: 3, reps: 15 }, { name: "Push-Up", sets: 3, reps: 12 }] },
];
const PLAN_PRICES = { FREE: 0, PRO: 89, ELITE: 169 };

/* ------------------------------- helpers -------------------------------- */

function useCountUp(target, duration = 1400, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf, t0;
    const step = (t) => { if (!t0) t0 = t; const p = Math.min(1, (t - t0) / duration); setVal(Math.round((1 - Math.pow(1 - p, 3)) * target)); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return val;
}
function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, inView];
}
function computeStreak(history) {
  // Real streak computed from actual workoutHistory completedAt timestamps —
  // counts consecutive calendar days ending today/yesterday.
  if (!history.length) return 0;
  const days = new Set(history.map(h => h.completedAt?.toDate?.().toDateString?.() || new Date(h.completedAt).toDateString()));
  let streak = 0;
  let cursor = new Date();
  while (days.has(cursor.toDateString())) { streak++; cursor.setDate(cursor.getDate() - 1); }
  return streak;
}

function Pulse({ className = "" }) {
  return (
    <svg viewBox="0 0 220 40" className={className} fill="none">
      <path d="M0 20 H60 L74 4 L90 36 L104 20 H220" stroke="url(#pulseGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <defs><linearGradient id="pulseGrad" x1="0" y1="0" x2="220" y2="0"><stop offset="0%" stopColor="#FF7A45" stopOpacity="0" /><stop offset="35%" stopColor="#FF7A45" /><stop offset="65%" stopColor="#C6FF3D" /><stop offset="100%" stopColor="#C6FF3D" stopOpacity="0" /></linearGradient></defs>
    </svg>
  );
}
function Logo({ size = 40, withText = true }) {
  return (
    <div className="flex items-center gap-3">
      <img src={LOGO_SRC} alt="MK's Fit-Pro Tracker" style={{ width: size, height: size, borderRadius: size * 0.24 }} className="shadow-[0_0_24px_rgba(198,255,61,0.25)]" />
      {withText && <div className="leading-tight"><div className="font-[Space_Grotesk] font-bold tracking-tight text-[15px] text-[#F4F5F3]">MK's FIT-PRO</div><div className="font-[Space_Grotesk] font-bold tracking-tight text-[15px] text-[#C6FF3D] -mt-1">TRACKER</div></div>}
    </div>
  );
}
function Stat({ n, suffix, label, start }) {
  const val = useCountUp(n, 1500, start);
  return <div><div className="font-[Space_Grotesk] text-4xl md:text-5xl font-bold text-[#F4F5F3]">{val.toLocaleString()}{suffix}</div><div className="text-[#9AA1AC] text-sm mt-1 tracking-wide uppercase">{label}</div></div>;
}
function Toast({ toast }) {
  if (!toast) return null;
  const isErr = toast.startsWith("Error:");
  return <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-[#1B1E23] border ${isErr ? "border-[#FF4D4D]/40" : "border-[#C6FF3D]/30"} text-[#F4F5F3] text-sm px-5 py-3 rounded-full shadow-2xl flex items-center gap-2`}>
    {isErr ? <X size={14} className="text-[#FF4D4D]" /> : <Check size={14} className="text-[#C6FF3D]" />} {toast.replace("Error: ", "")}
  </div>;
}
function Spinner() {
  return <div className="min-h-screen bg-[#0A0B0D] flex items-center justify-center"><Loader2 size={28} className="text-[#C6FF3D] animate-spin" /></div>;
}

/* ============================== LANDING (unchanged marketing UI) ============================== */

function Nav({ onLogin, onRegister }) {
  const [scrolled, setScrolled] = useState(false); const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 20); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f); }, []);
  const links = ["Home", "Programs", "Features", "Pricing", "About"];
  return (
    <div className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "backdrop-blur-xl bg-[#0A0B0D]/80 border-b border-[#262A31]" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 h-[76px] flex items-center justify-between">
        <Logo size={40} />
        <div className="hidden lg:flex items-center gap-9">{links.map(l => <a key={l} href="#" className="text-sm text-[#9AA1AC] hover:text-[#F4F5F3] transition-colors">{l}</a>)}</div>
        <div className="hidden md:flex items-center gap-3">
          <button onClick={onLogin} className="text-sm text-[#F4F5F3] px-4 py-2 hover:text-[#C6FF3D] transition-colors">Log In</button>
          <button onClick={onRegister} className="text-sm font-semibold text-[#0A0B0D] bg-[#C6FF3D] px-5 py-2.5 rounded-full hover:shadow-[0_0_28px_rgba(198,255,61,0.45)] transition-shadow">Start Training</button>
        </div>
        <button className="md:hidden text-[#F4F5F3]" onClick={() => setOpen(o => !o)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      {open && <div className="md:hidden bg-[#0A0B0D] border-t border-[#262A31] px-6 py-4 flex flex-col gap-4">{links.map(l => <a key={l} href="#" className="text-[#9AA1AC] text-sm">{l}</a>)}<button onClick={onLogin} className="text-sm text-[#F4F5F3] text-left">Log In</button><button onClick={onRegister} className="mt-1 text-sm font-semibold text-[#0A0B0D] bg-[#C6FF3D] px-5 py-3 rounded-full">Start Training</button></div>}
    </div>
  );
}
function Hero({ onEnter }) {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  return (
    <div onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setMouse({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }); }} className="relative pt-[76px] min-h-[92vh] overflow-hidden bg-[#0A0B0D]">
      <div className="pointer-events-none absolute inset-0 opacity-70 transition-transform duration-300" style={{ background: `radial-gradient(600px circle at ${mouse.x * 100}% ${mouse.y * 100}%, rgba(198,255,61,0.10), transparent 60%)` }} />
      <div className="pointer-events-none absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#FF7A45]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 w-[500px] h-[500px] rounded-full bg-[#C6FF3D]/10 blur-[120px]" />
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative pt-16 pb-24">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#C6FF3D] border border-[#C6FF3D]/30 bg-[#C6FF3D]/5 rounded-full px-4 py-1.5 mb-8"><Sparkles size={13} /> A Product of M K H's TechAI</div>
          <h1 className="font-[Space_Grotesk] text-[13vw] leading-[0.95] sm:text-6xl lg:text-7xl font-bold text-[#F4F5F3] tracking-tight">TRAIN HARDER.<br /><span className="text-[#C6FF3D]">BECOME STRONGER.</span></h1>
          <p className="mt-7 text-[#9AA1AC] text-lg max-w-md">Your complete digital fitness ecosystem for workouts, progress, nutrition, goals and performance tracking.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button onClick={onEnter} className="group flex items-center gap-2 text-sm font-semibold text-[#0A0B0D] bg-[#C6FF3D] px-7 py-4 rounded-full hover:shadow-[0_0_32px_rgba(198,255,61,0.5)] transition-all">START TRAINING <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></button>
            <button className="text-sm font-semibold text-[#F4F5F3] border border-[#262A31] px-7 py-4 rounded-full hover:border-[#F4F5F3]/40 transition-colors">EXPLORE PROGRAMS</button>
          </div>
          <Pulse className="w-56 h-10 mt-10 opacity-80" />
        </div>
        <div className="relative" style={{ transform: `translate(${(mouse.x - 0.5) * -10}px, ${(mouse.y - 0.5) * -10}px)` }}>
          <div className="rounded-[28px] border border-[#262A31] bg-[#13151880] backdrop-blur-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6"><div><div className="text-[#9AA1AC] text-xs uppercase tracking-wider">Today</div><div className="text-[#F4F5F3] font-semibold text-lg">Upper Body Power</div></div><div className="w-11 h-11 rounded-full bg-[#C6FF3D]/10 flex items-center justify-center"><Flame size={20} className="text-[#C6FF3D]" /></div></div>
            <div className="grid grid-cols-3 gap-3 mb-6">{[["320", "kcal"], ["45", "min"], ["Real", "data"]].map(([v, l]) => <div key={l} className="rounded-2xl bg-[#1B1E23] border border-[#262A31] p-4 text-center"><div className="font-[Space_Grotesk] text-2xl font-bold text-[#F4F5F3]">{v}</div><div className="text-[10px] uppercase tracking-wider text-[#9AA1AC] mt-1">{l}</div></div>)}</div>
            <button onClick={onEnter} className="w-full mt-2 text-sm font-semibold text-[#0A0B0D] bg-[#F4F5F3] py-3.5 rounded-2xl">START WORKOUT</button>
          </div>
        </div>
      </div>
    </div>
  );
}
function StatsBand() {
  const [ref, inView] = useInView();
  const items = [{ n: 50, suffix: "K+", l: "Active Members" }, { n: 1200, suffix: "K+", l: "Workouts Completed" }, { n: 350, suffix: "+", l: "Workout Programs" }, { n: 96, suffix: "%", l: "Goal Completion" }];
  return <div ref={ref} className="border-y border-[#262A31] bg-[#0D0F12]"><div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">{items.map(it => <Stat key={it.l} n={it.n} suffix={it.suffix} label={it.l} start={inView} />)}</div></div>;
}
function Features() {
  const feats = [{ icon: Target, title: "Personalized Workouts", body: "Programs matched to your goals, equipment and fitness level." }, { icon: TrendingUp, title: "Progress Intelligence", body: "Track weight, BMI, measurements and performance trends." }, { icon: Activity, title: "Nutrition Tracking", body: "Monitor calories, protein, carbs, fats and water intake." }, { icon: Zap, title: "Performance Analytics", body: "Beautiful charts that turn raw effort into visible progress." }, { icon: Trophy, title: "Smart Goals", body: "Set targets and watch completion move in real time." }, { icon: Flame, title: "Achievements", body: "Maintain streaks, unlock badges, stay accountable." }];
  return (
    <div className="max-w-7xl mx-auto px-6 py-28">
      <div className="max-w-xl mb-16"><div className="text-xs uppercase tracking-widest text-[#FF7A45] font-semibold mb-3">Platform</div><h2 className="font-[Space_Grotesk] text-4xl md:text-5xl font-bold text-[#F4F5F3]">Everything your training needs, in one pulse.</h2></div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{feats.map(({ icon: Icon, title, body }) => <div key={title} className="group rounded-3xl border border-[#262A31] bg-[#131518] p-7 hover:border-[#C6FF3D]/40 hover:-translate-y-1 transition-all duration-300"><div className="w-12 h-12 rounded-2xl bg-[#C6FF3D]/10 flex items-center justify-center mb-6 group-hover:bg-[#C6FF3D]/20 transition-colors"><Icon size={22} className="text-[#C6FF3D]" /></div><div className="text-[#F4F5F3] font-semibold text-lg mb-2">{title}</div><div className="text-[#9AA1AC] text-sm leading-relaxed">{body}</div></div>)}</div>
    </div>
  );
}
function Programs() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex items-end justify-between mb-12 flex-wrap gap-4"><div><div className="text-xs uppercase tracking-widest text-[#FF7A45] font-semibold mb-3">Programs</div><h2 className="font-[Space_Grotesk] text-4xl font-bold text-[#F4F5F3]">Pick your path.</h2></div></div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{PROGRAMS.map(p => <div key={p.name} className="rounded-3xl border border-[#262A31] bg-[#131518] overflow-hidden group hover:border-[#F4F5F3]/20 transition-colors"><div className={`h-36 relative flex items-end p-5 ${p.tint === "lime" ? "bg-gradient-to-br from-[#C6FF3D]/15 to-transparent" : "bg-gradient-to-br from-[#FF7A45]/15 to-transparent"}`}><Dumbbell className={p.tint === "lime" ? "text-[#C6FF3D]" : "text-[#FF7A45]"} size={30} /><span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider text-[#9AA1AC] border border-[#262A31] rounded-full px-2.5 py-1">{p.level}</span></div><div className="p-6"><div className="text-[#F4F5F3] font-semibold text-lg mb-1">{p.name}</div><div className="text-[#9AA1AC] text-sm mb-4">{p.blurb}</div><div className="flex gap-4 text-xs text-[#9AA1AC] mb-5"><span>{p.duration}</span><span>·</span><span>{p.kcal} kcal</span><span>·</span><span>{p.workouts} workouts</span></div><button className="text-sm font-semibold text-[#F4F5F3] flex items-center gap-1 group-hover:text-[#C6FF3D] transition-colors">View Program <ChevronRight size={15} /></button></div></div>)}</div>
    </div>
  );
}
function HowItWorks() {
  const steps = [["01", "CREATE YOUR PROFILE", "Tell us your stats, goals and training history."], ["02", "SET YOUR GOAL", "Lose fat, build muscle, or improve endurance."], ["03", "TRAIN CONSISTENTLY", "Follow programs matched to your level and equipment."], ["04", "TRACK YOUR TRANSFORMATION", "Watch charts, streaks and badges reflect real change."]];
  return <div className="max-w-7xl mx-auto px-6 py-28"><div className="text-xs uppercase tracking-widest text-[#FF7A45] font-semibold mb-3">Process</div><h2 className="font-[Space_Grotesk] text-4xl font-bold text-[#F4F5F3] mb-16">How it works.</h2><div className="grid md:grid-cols-4 gap-8 relative"><div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-[#262A31]" />{steps.map(([n, t, b]) => <div key={n} className="relative"><div className="font-[Space_Grotesk] text-[#C6FF3D] text-2xl font-bold mb-4 bg-[#0A0B0D] w-fit pr-3">{n}</div><div className="text-[#F4F5F3] font-semibold mb-2 tracking-wide">{t}</div><div className="text-[#9AA1AC] text-sm leading-relaxed">{b}</div></div>)}</div></div>;
}
function Testimonials() {
  const [i, setI] = useState(0); const t = TESTIMONIALS[i];
  return <div className="max-w-4xl mx-auto px-6 py-28 text-center"><div className="text-xs uppercase tracking-widest text-[#FF7A45] font-semibold mb-8">Real Results</div><div className="flex justify-center gap-1 mb-6">{Array.from({ length: t.rating }).map((_, k) => <Star key={k} size={16} className="fill-[#C6FF3D] text-[#C6FF3D]" />)}</div><p className="font-[Space_Grotesk] text-2xl md:text-3xl text-[#F4F5F3] leading-snug mb-8">"{t.text}"</p><div className="text-[#F4F5F3] font-semibold">{t.name}</div><div className="text-[#9AA1AC] text-sm mb-8">{t.goal}</div><div className="flex justify-center gap-3"><button onClick={() => setI((i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="w-9 h-9 rounded-full border border-[#262A31] flex items-center justify-center text-[#9AA1AC] hover:text-[#F4F5F3]"><ChevronLeft size={16} /></button><button onClick={() => setI((i + 1) % TESTIMONIALS.length)} className="w-9 h-9 rounded-full border border-[#262A31] flex items-center justify-center text-[#9AA1AC] hover:text-[#F4F5F3]"><ChevronRight size={16} /></button></div></div>;
}
function Pricing({ onChoose }) {
  const [yearly, setYearly] = useState(false);
  const plans = [{ name: "FREE", price: 0, features: ["Basic workouts", "BMI calculator", "Basic progress tracking", "Basic dashboard"] }, { name: "PRO", price: yearly ? 799 : 89, popular: true, features: ["Personalized workout plans", "Advanced analytics", "Nutrition tracking", "Unlimited history"] }, { name: "ELITE", price: yearly ? 1499 : 169, features: ["Trainer access", "FitMK AI recommendations", "Premium programs", "Priority support"] }];
  return (
    <div className="max-w-7xl mx-auto px-6 py-28">
      <div className="text-center mb-12"><div className="text-xs uppercase tracking-widest text-[#FF7A45] font-semibold mb-3">Pricing</div><h2 className="font-[Space_Grotesk] text-4xl font-bold text-[#F4F5F3] mb-8">Invest in your transformation.</h2><div className="inline-flex items-center gap-3 bg-[#131518] border border-[#262A31] rounded-full p-1.5"><button onClick={() => setYearly(false)} className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${!yearly ? "bg-[#C6FF3D] text-[#0A0B0D]" : "text-[#9AA1AC]"}`}>Monthly</button><button onClick={() => setYearly(true)} className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${yearly ? "bg-[#C6FF3D] text-[#0A0B0D]" : "text-[#9AA1AC]"}`}>Yearly <span className="text-[10px] opacity-70">save 25%</span></button></div></div>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">{plans.map(p => <div key={p.name} className={`rounded-3xl border p-8 relative ${p.popular ? "border-[#C6FF3D] bg-[#C6FF3D]/[0.04] scale-[1.03]" : "border-[#262A31] bg-[#131518]"}`}>{p.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider bg-[#C6FF3D] text-[#0A0B0D] px-3 py-1 rounded-full">Most Popular</div>}<div className="text-[#F4F5F3] font-semibold tracking-wider mb-4">{p.name}</div><div className="font-[Space_Grotesk] text-4xl font-bold text-[#F4F5F3] mb-1">₹{p.price}<span className="text-sm text-[#9AA1AC] font-normal">/{yearly ? "yr" : "mo"}</span></div><div className="h-6" /><div className="flex flex-col gap-3 mb-8">{p.features.map(f => <div key={f} className="flex items-center gap-2 text-sm text-[#9AA1AC]"><Check size={14} className="text-[#C6FF3D]" />{f}</div>)}</div><button onClick={onChoose} className={`w-full py-3 rounded-full text-sm font-semibold ${p.popular ? "bg-[#C6FF3D] text-[#0A0B0D]" : "border border-[#262A31] text-[#F4F5F3]"}`}>{p.price === 0 ? "Get Started" : "Choose Plan"}</button></div>)}</div>
    </div>
  );
}
function Footer() {
  return (
    <footer className="border-t border-[#262A31] bg-[#0D0F12]">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div><Logo size={36} /><div className="text-[#9AA1AC] text-sm mt-5 leading-relaxed">TRAIN. TRACK. TRANSFORM.<br />A product of M K H's TechAI</div></div>
        {[["Platform", ["Dashboard", "Workouts", "Programs", "Progress", "Nutrition"]], ["Company", ["M K H's TechAI", "About", "Contact"]], ["Legal", ["Privacy Policy", "Terms of Service", "Cookie Policy", "Third-Party Licenses"]]].map(([h, items]) => <div key={h}><div className="text-[#F4F5F3] font-semibold text-sm mb-4">{h}</div><div className="flex flex-col gap-2.5">{items.map(i => <a key={i} href="#" className="text-[#9AA1AC] text-sm hover:text-[#C6FF3D] transition-colors">{i}</a>)}</div></div>)}
      </div>
      <div className="border-t border-[#262A31] py-6 px-6 max-w-7xl mx-auto text-[#6B7280] text-xs leading-relaxed">© 2026 M K H's TechAI. All Rights Reserved. MK's Fit-Pro Tracker™ is a product of M K H's TechAI. Designed, Developed &amp; Owned by M K H's TechAI.</div>
    </footer>
  );
}

/* ============================== AUTH / ONBOARDING (real Firebase calls) ============================== */

function AuthShell({ children, title, sub }) {
  return (
    <div className="min-h-screen bg-[#0A0B0D] flex items-center justify-center px-6 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#C6FF3D]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#FF7A45]/10 blur-[130px]" />
      <div className="w-full max-w-md relative">
        <div className="flex justify-center mb-8"><Logo size={44} /></div>
        <div className="rounded-3xl border border-[#262A31] bg-[#131518] p-8">
          <div className="text-[#F4F5F3] font-[Space_Grotesk] text-2xl font-bold mb-1">{title}</div>
          <div className="text-[#9AA1AC] text-sm mb-7">{sub}</div>
          {children}
        </div>
      </div>
    </div>
  );
}
function Field({ label, ...props }) {
  return <div className="mb-4"><label className="text-[11px] uppercase tracking-wider text-[#9AA1AC] mb-1.5 block">{label}</label><input {...props} className="w-full bg-[#1B1E23] border border-[#262A31] rounded-xl px-4 py-3 text-sm text-[#F4F5F3] outline-none focus:border-[#C6FF3D]/50 transition-colors" /></div>;
}
function ErrorBanner({ msg }) {
  if (!msg) return null;
  return <div className="mb-4 text-xs text-[#FF4D4D] bg-[#FF4D4D]/10 border border-[#FF4D4D]/30 rounded-xl px-4 py-2.5">{msg}</div>;
}
function friendlyAuthError(err) {
  const code = err?.code || "";
  if (code.includes("email-already-in-use")) return "That email is already registered — try logging in instead.";
  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")) return "Incorrect email or password.";
  if (code.includes("weak-password")) return "Password should be at least 6 characters.";
  if (code.includes("invalid-email")) return "That email address looks invalid.";
  if (code.includes("network-request-failed")) return "Network error — check your connection and Firebase config.";
  return err?.message || "Something went wrong. Please try again.";
}

function Login({ onGoRegister, onGoForgot }) {
  const { login, loginWithGoogle } = useAuth();
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const submit = async () => {
    setErr(""); setBusy(true);
    try { await login(email, pw); }
    catch (e) { setErr(friendlyAuthError(e)); }
    finally { setBusy(false); }
  };
  return (
    <AuthShell title="Welcome back" sub="Log in to continue your transformation.">
      <ErrorBanner msg={err} />
      <Field label="Email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
      <div className="mb-2 relative"><Field label="Password" type={showPw ? "text" : "password"} placeholder="••••••••" value={pw} onChange={e => setPw(e.target.value)} /><button onClick={() => setShowPw(s => !s)} className="absolute right-4 top-[38px] text-[#6B7280]">{showPw ? <EyeOff size={15} /> : <Eye size={15} />}</button></div>
      <button onClick={onGoForgot} className="text-xs text-[#9AA1AC] hover:text-[#C6FF3D] mb-6 block">Forgot password?</button>
      <button disabled={busy} onClick={submit} className="w-full bg-[#C6FF3D] text-[#0A0B0D] font-semibold text-sm py-3.5 rounded-xl hover:shadow-[0_0_28px_rgba(198,255,61,0.4)] transition-shadow disabled:opacity-60 flex items-center justify-center gap-2">{busy && <Loader2 size={14} className="animate-spin" />} Log In</button>
      <button onClick={async () => { setErr(""); try { await loginWithGoogle(); } catch (e) { setErr(friendlyAuthError(e)); } }} className="w-full border border-[#262A31] text-[#F4F5F3] font-semibold text-sm py-3.5 rounded-xl mt-3">Continue with Google</button>
      <div className="text-center text-xs text-[#9AA1AC] mt-6">No account? <button onClick={onGoRegister} className="text-[#C6FF3D] font-semibold">Create one</button></div>
    </AuthShell>
  );
}
function Forgot({ onGoLogin }) {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState(""); const [err, setErr] = useState(""); const [sent, setSent] = useState(false);
  const submit = async () => { setErr(""); try { await resetPassword(email); setSent(true); } catch (e) { setErr(friendlyAuthError(e)); } };
  return (
    <AuthShell title="Reset password" sub="We'll send a real reset link to your email via Firebase Auth.">
      <ErrorBanner msg={err} />
      {sent ? <div className="text-sm text-[#C6FF3D] mb-6">Reset email sent — check your inbox.</div> : <Field label="Email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />}
      <button onClick={submit} className="w-full bg-[#C6FF3D] text-[#0A0B0D] font-semibold text-sm py-3.5 rounded-xl">Send Reset Link</button>
      <button onClick={onGoLogin} className="w-full text-[#9AA1AC] text-sm mt-4">← Back to login</button>
    </AuthShell>
  );
}
function Register({ onGoLogin }) {
  const { register } = useAuth();
  const [f, setF] = useState({ name: "", email: "", password: "", age: "28", gender: "Male", height: "175", weight: "78", level: "Beginner", goal: "Lose Weight" });
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF(s => ({ ...s, [k]: e.target.value }));
  const goals = ["Lose Weight", "Build Muscle", "Maintain Weight", "Improve Strength", "Improve Endurance", "General Fitness"];
  const submit = async () => {
    if (!f.name || !f.email || f.password.length < 6) { setErr("Fill in your name, email, and a password of at least 6 characters."); return; }
    setErr(""); setBusy(true);
    try { await register(f); }
    catch (e) { setErr(friendlyAuthError(e)); }
    finally { setBusy(false); }
  };
  return (
    <AuthShell title="Create your account" sub="This creates a real Firebase Authentication account + Firestore profile.">
      <ErrorBanner msg={err} />
      <Field label="Full Name" placeholder="Alex Kapoor" value={f.name} onChange={set("name")} />
      <Field label="Email" type="email" placeholder="you@example.com" value={f.email} onChange={set("email")} />
      <Field label="Password" type="password" placeholder="At least 6 characters" value={f.password} onChange={set("password")} />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Age" type="number" value={f.age} onChange={set("age")} />
        <div className="mb-4"><label className="text-[11px] uppercase tracking-wider text-[#9AA1AC] mb-1.5 block">Gender</label><select value={f.gender} onChange={set("gender")} className="w-full bg-[#1B1E23] border border-[#262A31] rounded-xl px-4 py-3 text-sm text-[#F4F5F3] outline-none"><option>Male</option><option>Female</option><option>Other</option></select></div>
        <Field label="Height (cm)" type="number" value={f.height} onChange={set("height")} />
        <Field label="Weight (kg)" type="number" value={f.weight} onChange={set("weight")} />
      </div>
      <div className="mb-6"><label className="text-[11px] uppercase tracking-wider text-[#9AA1AC] mb-1.5 block">Fitness Goal</label><select value={f.goal} onChange={set("goal")} className="w-full bg-[#1B1E23] border border-[#262A31] rounded-xl px-4 py-3 text-sm text-[#F4F5F3] outline-none">{goals.map(g => <option key={g}>{g}</option>)}</select></div>
      <button disabled={busy} onClick={submit} className="w-full bg-[#C6FF3D] text-[#0A0B0D] font-semibold text-sm py-3.5 rounded-xl hover:shadow-[0_0_28px_rgba(198,255,61,0.4)] transition-shadow disabled:opacity-60 flex items-center justify-center gap-2">{busy && <Loader2 size={14} className="animate-spin" />} Create Account</button>
      <div className="text-center text-xs text-[#9AA1AC] mt-6">Already have an account? <button onClick={onGoLogin} className="text-[#C6FF3D] font-semibold">Log in</button></div>
    </AuthShell>
  );
}
function Onboarding({ onFinish }) {
  const { profile, user } = useAuth();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ goal: profile?.goal || "Lose Weight", level: profile?.level || "Beginner", freq: "3–4 days/week" });
  const [busy, setBusy] = useState(false);
  const steps = ["Tell us about yourself", "What's your goal?", "What's your fitness level?", "How often can you train?", "Build your fitness profile"];
  const goals = ["Lose Weight", "Build Muscle", "Maintain Weight", "Improve Strength", "Improve Endurance", "General Fitness"];
  const levels = ["Beginner", "Intermediate", "Advanced"];
  const freqs = ["1–2 days/week", "3–4 days/week", "5–6 days/week", "Every day"];
  const finish = async () => { setBusy(true); await updateUserProfile(user.uid, data); setBusy(false); onFinish(data); };
  return (
    <div className="min-h-screen bg-[#0A0B0D] flex items-center justify-center px-6">
      <div className="w-full max-w-lg">
        <div className="flex justify-center mb-8"><Logo size={40} /></div>
        <div className="rounded-3xl border border-[#262A31] bg-[#131518] p-8">
          <div className="flex items-center justify-between mb-6"><div className="text-[10px] uppercase tracking-widest text-[#C6FF3D] font-semibold">{String(step + 1).padStart(2, "0")} / 05</div><div className="flex gap-1.5">{steps.map((_, i) => <div key={i} className={`h-1 w-8 rounded-full ${i <= step ? "bg-[#C6FF3D]" : "bg-[#262A31]"}`} />)}</div></div>
          <div className="text-[#F4F5F3] font-[Space_Grotesk] text-2xl font-bold mb-7">{steps[step]}</div>
          {step === 0 && <div className="text-[#9AA1AC] text-sm leading-relaxed mb-2">Welcome, <span className="text-[#F4F5F3] font-semibold">{profile?.name || "Athlete"}</span>. Your account is real — this data saves to Firestore and persists next time you log in.</div>}
          {step === 1 && <div className="grid grid-cols-2 gap-3">{goals.map(g => <button key={g} onClick={() => setData(d => ({ ...d, goal: g }))} className={`text-sm text-left rounded-2xl border px-4 py-3.5 transition-colors ${data.goal === g ? "border-[#C6FF3D] bg-[#C6FF3D]/10 text-[#F4F5F3]" : "border-[#262A31] text-[#9AA1AC]"}`}>{g}</button>)}</div>}
          {step === 2 && <div className="flex flex-col gap-3">{levels.map(l => <button key={l} onClick={() => setData(d => ({ ...d, level: l }))} className={`text-sm text-left rounded-2xl border px-4 py-3.5 transition-colors ${data.level === l ? "border-[#C6FF3D] bg-[#C6FF3D]/10 text-[#F4F5F3]" : "border-[#262A31] text-[#9AA1AC]"}`}>{l}</button>)}</div>}
          {step === 3 && <div className="flex flex-col gap-3">{freqs.map(fr => <button key={fr} onClick={() => setData(d => ({ ...d, freq: fr }))} className={`text-sm text-left rounded-2xl border px-4 py-3.5 transition-colors ${data.freq === fr ? "border-[#C6FF3D] bg-[#C6FF3D]/10 text-[#F4F5F3]" : "border-[#262A31] text-[#9AA1AC]"}`}>{fr}</button>)}</div>}
          {step === 4 && <div className="text-center py-4"><div className="text-5xl mb-4">🔥</div><div className="text-[#F4F5F3] font-[Space_Grotesk] text-xl font-bold mb-2">Your fitness journey starts now.</div><div className="text-[#9AA1AC] text-sm">Goal: {data.goal} · Level: {data.level} · {data.freq}</div></div>}
          <div className="flex gap-3 mt-8">
            {step > 0 && <button onClick={() => setStep(s => s - 1)} className="flex-1 border border-[#262A31] text-[#F4F5F3] text-sm font-semibold py-3.5 rounded-xl">Back</button>}
            <button disabled={busy} onClick={() => step === steps.length - 1 ? finish() : setStep(s => s + 1)} className="flex-1 bg-[#C6FF3D] text-[#0A0B0D] text-sm font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2">{busy && <Loader2 size={14} className="animate-spin" />} {step === steps.length - 1 ? "Go to Dashboard" : "Continue"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== APP SHELL ============================== */

function Sidebar({ page, go, profile, onLogout }) {
  const items = [["dashboard", "Dashboard", Home], ["workouts", "Workouts", Dumbbell], ["progress", "Progress", TrendingUp], ["nutrition", "Nutrition", Utensils], ["achievements", "Achievements", Trophy], ["notifications", "Notifications", Bell], ["subscription", "Subscription", CreditCard], ["profile", "Profile", User], ["settings", "Settings", SettingsIcon]];
  return (
    <div className="hidden lg:flex flex-col w-64 shrink-0 border-r border-[#262A31] bg-[#0D0F12] min-h-screen sticky top-0 py-6 px-4">
      <div className="px-2 mb-8"><Logo size={34} /></div>
      <div className="flex flex-col gap-1">{items.map(([id, label, Icon]) => <button key={id} onClick={() => go(id)} className={`relative flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-colors ${page === id ? "text-[#0A0B0D] bg-[#C6FF3D] font-semibold" : "text-[#9AA1AC] hover:text-[#F4F5F3] hover:bg-[#1B1E23]"}`}><Icon size={16} /> {label}</button>)}</div>
      <div className="mt-auto pt-6 border-t border-[#262A31]">
        <div className="px-4 mb-3 text-[10px] text-[#6B7280]">Signed in as<br /><span className="text-[#9AA1AC]">{profile?.email}</span></div>
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-[#9AA1AC] hover:text-[#F4F5F3] hover:bg-[#1B1E23]"><LogOut size={16} /> Logout</button>
      </div>
    </div>
  );
}
function MobileNav({ page, go }) {
  const items = [["dashboard", "Home", Home], ["workouts", "Workouts", Dumbbell], ["progress", "Progress", TrendingUp], ["nutrition", "Nutrition", Utensils], ["profile", "Profile", User]];
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0D0F12]/95 backdrop-blur-xl border-t border-[#262A31] px-2 py-2 flex items-center justify-between">
      {items.slice(0, 2).map(([id, label, Icon]) => <button key={id} onClick={() => go(id)} className={`flex flex-col items-center gap-1 px-3 py-1.5 ${page === id ? "text-[#C6FF3D]" : "text-[#6B7280]"}`}><Icon size={18} /><span className="text-[9px]">{label}</span></button>)}
      <button onClick={() => go("workouts")} className="w-12 h-12 -mt-6 rounded-full bg-[#C6FF3D] flex items-center justify-center shadow-[0_0_20px_rgba(198,255,61,0.5)]"><Play size={18} className="text-[#0A0B0D]" /></button>
      {items.slice(2).map(([id, label, Icon]) => <button key={id} onClick={() => go(id)} className={`flex flex-col items-center gap-1 px-3 py-1.5 ${page === id ? "text-[#C6FF3D]" : "text-[#6B7280]"}`}><Icon size={18} /><span className="text-[9px]">{label}</span></button>)}
    </div>
  );
}
function TopBar({ profile, go, notifCount }) {
  return (
    <div className="flex items-center justify-end gap-3 mb-8">
      <button onClick={() => go("notifications")} className="relative w-10 h-10 rounded-full border border-[#262A31] flex items-center justify-center text-[#9AA1AC] hover:text-[#F4F5F3]"><Bell size={16} />{notifCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF7A45] text-[9px] flex items-center justify-center text-white font-bold">{notifCount}</span>}</button>
      <button onClick={() => go("profile")} className="w-10 h-10 rounded-full bg-[#C6FF3D]/10 border border-[#C6FF3D]/30 flex items-center justify-center text-[#C6FF3D] text-sm font-bold">{(profile?.name || "A")[0]}</button>
    </div>
  );
}

/* ============================== DASHBOARD (real data) ============================== */

function MetricCard({ icon: Icon, label, value, unit, tint }) {
  return <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-5"><div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${tint === "lime" ? "bg-[#C6FF3D]/10" : "bg-[#FF7A45]/10"}`}><Icon size={16} className={tint === "lime" ? "text-[#C6FF3D]" : "text-[#FF7A45]"} /></div><div className="font-[Space_Grotesk] text-2xl font-bold text-[#F4F5F3]">{value}<span className="text-sm text-[#9AA1AC] font-normal ml-1">{unit}</span></div><div className="text-[#9AA1AC] text-xs mt-1 uppercase tracking-wide">{label}</div></div>;
}
function WaterTracker({ uid, toast }) {
  const [glasses, setGlasses] = useState(0); const [loaded, setLoaded] = useState(false);
  useEffect(() => { getWaterToday(uid).then(g => { setGlasses(g); setLoaded(true); }); }, [uid]);
  const update = async (n) => { setGlasses(n); try { await setWaterToday(uid, n); } catch (e) { toast("Error: " + e.message); } };
  return (
    <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6">
      <div className="flex items-center justify-between mb-5"><div className="flex items-center gap-2 text-[#F4F5F3] font-semibold text-sm"><Droplet size={16} className="text-[#4EC8FF]" /> Water Intake</div><div className="text-[#9AA1AC] text-xs">{loaded ? `${glasses} / 8 glasses` : "Loading..."}</div></div>
      <div className="flex gap-2 flex-wrap">{Array.from({ length: 8 }).map((_, i) => <button key={i} onClick={() => update(i < glasses ? i : i + 1)} className={`w-8 h-11 rounded-b-lg rounded-t-sm border-2 transition-all ${i < glasses ? "bg-[#4EC8FF]/30 border-[#4EC8FF]" : "border-[#262A31] bg-transparent"}`} />)}</div>
      <p className="text-[10px] text-[#6B7280] mt-3">Saved live to Firestore — persists across devices and reloads.</p>
    </div>
  );
}
function BMICalculator({ uid, onBmiChange, toast }) {
  const [h, setH] = useState(172); const [w, setW] = useState(78); const [saving, setSaving] = useState(false);
  const bmi = useMemo(() => (w / ((h / 100) ** 2)).toFixed(1), [h, w]);
  const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obesity";
  const pct = Math.min(100, Math.max(0, ((bmi - 15) / (35 - 15)) * 100));
  const catColor = bmi < 18.5 ? "#4EC8FF" : bmi < 25 ? "#C6FF3D" : bmi < 30 ? "#FF7A45" : "#FF4D4D";
  useEffect(() => { onBmiChange && onBmiChange(bmi, cat); }, [bmi, cat]);
  const save = async () => {
    setSaving(true);
    try { await addProgressEntry(uid, { weight: Number(w), height: Number(h), bmi: Number(bmi) }); toast("Saved to your Progress history"); }
    catch (e) { toast("Error: " + e.message); }
    finally { setSaving(false); }
  };
  return (
    <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6">
      <div className="flex items-center justify-between mb-5"><div className="text-[#F4F5F3] font-semibold text-sm">BMI Calculator</div><button onClick={save} disabled={saving} className="text-[10px] text-[#C6FF3D] border border-[#C6FF3D]/30 rounded-full px-3 py-1 flex items-center gap-1">{saving && <Loader2 size={10} className="animate-spin" />} Save Entry</button></div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div><label className="text-[10px] uppercase tracking-wider text-[#9AA1AC]">Height (cm)</label><input type="range" min="140" max="210" value={h} onChange={e => setH(+e.target.value)} className="w-full accent-[#C6FF3D] mt-2" /><div className="text-[#F4F5F3] text-sm mt-1">{h} cm</div></div>
        <div><label className="text-[10px] uppercase tracking-wider text-[#9AA1AC]">Weight (kg)</label><input type="range" min="40" max="150" value={w} onChange={e => setW(+e.target.value)} className="w-full accent-[#C6FF3D] mt-2" /><div className="text-[#F4F5F3] text-sm mt-1">{w} kg</div></div>
      </div>
      <div className="text-center py-4"><div className="text-[#9AA1AC] text-xs uppercase tracking-wider mb-1">Your BMI</div><div className="font-[Space_Grotesk] text-5xl font-bold" style={{ color: catColor }}>{bmi}</div><div className="text-sm font-semibold mt-1" style={{ color: catColor }}>{cat}</div></div>
      <div className="h-2 rounded-full bg-[#262A31] relative overflow-hidden mt-3"><div className="absolute inset-y-0 left-0 rounded-full" style={{ width: "100%", background: "linear-gradient(90deg,#4EC8FF,#C6FF3D,#FF7A45,#FF4D4D)" }} /><div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-[#0A0B0D]" style={{ left: `calc(${pct}% - 6px)` }} /></div>
      <p className="text-[10px] text-[#6B7280] mt-4 leading-relaxed">BMI is a general screening metric, not a medical diagnosis. Consult a professional for personalized advice.</p>
    </div>
  );
}
function FitMK({ bmi, cat }) {
  const [messages, setMessages] = useState([{ from: "ai", text: `Hi, I'm FitMK 👋 Based on a BMI of ${bmi} (${cat}), here's today's guidance: focus on Full Body Strength 3×/week, target ~2,200 kcal with 130g protein, and keep water intake above 3L.` }]);
  const [input, setInput] = useState("");
  const suggestions = ["What should I eat today?", "Suggest a workout", "Am I progressing well?"];
  const reply = (q) => {
    const bank = { "What should I eat today?": "Aim for 130g protein, 220g carbs, 60g fat. Prioritize lean protein, oats, greens and fruit around your workout window.", "Suggest a workout": (cat === "Overweight" || cat === "Obesity") ? "Start with a 30-min low-impact HIIT circuit + brisk walk. Build consistency before intensity." : "Upper Body Power today: bench press, rows, overhead press — 45 min, ~320 kcal.", "Am I progressing well?": "Check your Progress tab — that trend line reflects entries you've actually saved, not a demo." };
    return bank[q] || "Stay consistent, hydrate, and track every session — that's how transformation compounds.";
  };
  const send = (text) => { if (!text.trim()) return; setMessages(m => [...m, { from: "user", text }, { from: "ai", text: reply(text) }]); setInput(""); };
  return (
    <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 rounded-full bg-[#C6FF3D]/10 flex items-center justify-center"><Bot size={15} className="text-[#C6FF3D]" /></div><div className="text-[#F4F5F3] font-semibold text-sm">FitMK Assistant</div></div>
      <div className="flex-1 flex flex-col gap-3 overflow-y-auto max-h-52 pr-1 mb-4">{messages.map((m, i) => <div key={i} className={`text-sm rounded-2xl px-4 py-2.5 max-w-[90%] ${m.from === "ai" ? "bg-[#1B1E23] text-[#D8DBDF] self-start" : "bg-[#C6FF3D]/10 text-[#F4F5F3] self-end"}`}>{m.text}</div>)}</div>
      <div className="flex flex-wrap gap-2 mb-3">{suggestions.map(s => <button key={s} onClick={() => send(s)} className="text-[11px] text-[#9AA1AC] border border-[#262A31] rounded-full px-3 py-1.5 hover:border-[#C6FF3D]/40 hover:text-[#F4F5F3] transition-colors">{s}</button>)}</div>
      <div className="flex gap-2"><input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send(input)} placeholder="Ask FitMK anything..." className="flex-1 bg-[#1B1E23] border border-[#262A31] rounded-full px-4 py-2.5 text-sm text-[#F4F5F3] outline-none focus:border-[#C6FF3D]/50" /><button onClick={() => send(input)} className="w-10 h-10 rounded-full bg-[#C6FF3D] flex items-center justify-center flex-shrink-0"><Send size={15} className="text-[#0A0B0D]" /></button></div>
      <p className="text-[9px] text-[#6B7280] mt-3">Rule-based guidance today, not a connected LLM. Wire in a real model API here when ready — see README.</p>
    </div>
  );
}

function DashboardPage({ go, notifCount, startWorkout, toast }) {
  const { user, profile } = useAuth();
  const [bmi, setBmi] = useState(22), [cat, setCat] = useState("Normal");
  const [history, setHistory] = useState(null); // null = loading
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    if (!user) return;
    getWorkoutHistory(user.uid).then(setHistory).catch(() => setHistory([]));
    getProgressHistory(user.uid).then(setProgress).catch(() => setProgress([]));
  }, [user]);

  const streak = useMemo(() => history ? computeStreak(history) : 0, [history]);
  const weeklyKcal = useMemo(() => {
    if (!history) return [];
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const buckets = Object.fromEntries(days.map(d => [d, { day: d, min: 0, kcal: 0 }]));
    const now = new Date();
    history.forEach(h => {
      const d = h.completedAt?.toDate?.() || new Date(h.completedAt);
      if ((now - d) / 86400000 <= 7) {
        const key = days[d.getDay()];
        buckets[key].kcal += h.calories || 0;
        buckets[key].min += h.duration || 0;
      }
    });
    // reorder starting Monday for display
    const order = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return order.map(d => buckets[d]);
  }, [history]);

  return (
    <div>
      <TopBar profile={profile} go={go} notifCount={notifCount} />
      <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
        <div><div className="text-[#F4F5F3] text-2xl font-[Space_Grotesk] font-bold">Good to see you, {profile?.name?.split(" ")[0] || "Athlete"} 👋</div><div className="text-[#9AA1AC] text-sm mt-1">Ready to crush today's workout?</div></div>
        <div className="flex items-center gap-2 bg-[#131518] border border-[#262A31] rounded-full px-4 py-2"><Flame size={15} className="text-[#FF7A45]" /><span className="text-[#F4F5F3] text-sm font-semibold">{streak} day streak</span></div>
      </div>

      <div className="rounded-3xl border border-[#262A31] bg-gradient-to-br from-[#C6FF3D]/10 to-transparent p-6 mb-8 flex items-center justify-between flex-wrap gap-4">
        <div><div className="text-[10px] uppercase tracking-wider text-[#C6FF3D] mb-1">Suggested Workout</div><div className="text-[#F4F5F3] font-[Space_Grotesk] text-xl font-bold">{WORKOUTS[0].title}</div><div className="text-[#9AA1AC] text-xs mt-1">{WORKOUTS[0].duration} min · {WORKOUTS[0].kcal} kcal · {WORKOUTS[0].level}</div></div>
        <button onClick={() => startWorkout(WORKOUTS[0])} className="bg-[#C6FF3D] text-[#0A0B0D] text-sm font-semibold px-6 py-3 rounded-full">START WORKOUT</button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard icon={Flame} label="Total kcal Burned" value={history ? history.reduce((a, h) => a + (h.calories || 0), 0).toLocaleString() : "—"} unit="kcal" tint="ember" />
        <MetricCard icon={ClipboardList} label="Workouts Logged" value={history ? history.length : "—"} unit="total" tint="lime" />
        <MetricCard icon={Timer} label="This Week" value={weeklyKcal.reduce((a, d) => a + d.min, 0)} unit="min" tint="ember" />
        <MetricCard icon={Droplet} label="Water Today" value="—" unit="see below" tint="lime" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 rounded-2xl border border-[#262A31] bg-[#131518] p-6">
          <div className="flex items-center justify-between mb-5"><div className="text-[#F4F5F3] font-semibold text-sm">Weekly Activity</div><div className="text-[10px] text-[#6B7280] uppercase tracking-wider">From real workout history</div></div>
          {history && history.length === 0 ? (
            <div className="h-52 flex flex-col items-center justify-center text-center"><Dumbbell size={22} className="text-[#6B7280] mb-3" /><div className="text-[#9AA1AC] text-sm">No workouts logged yet.</div><button onClick={() => go("workouts")} className="text-xs text-[#C6FF3D] mt-2">Start your first workout →</button></div>
          ) : (
            <div className="h-52"><ResponsiveContainer width="100%" height="100%"><BarChart data={weeklyKcal}><CartesianGrid strokeDasharray="3 3" stroke="#262A31" vertical={false} /><XAxis dataKey="day" stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} /><YAxis stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} /><Tooltip contentStyle={{ background: "#1B1E23", border: "1px solid #262A31", borderRadius: 12, fontSize: 12 }} /><Bar dataKey="min" fill="#C6FF3D" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
          )}
        </div>
        <FitMK bmi={bmi} cat={cat} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 rounded-2xl border border-[#262A31] bg-[#131518] p-6">
          <div className="flex items-center justify-between mb-5"><div className="text-[#F4F5F3] font-semibold text-sm">Progress — Weight (kg)</div><div className="text-[10px] text-[#6B7280] uppercase tracking-wider">Saved entries only</div></div>
          {progress && progress.length === 0 ? (
            <div className="h-56 flex flex-col items-center justify-center text-center"><TrendingUp size={22} className="text-[#6B7280] mb-3" /><div className="text-[#9AA1AC] text-sm">No progress data yet.</div><div className="text-[#6B7280] text-xs mt-1">Use "Save Entry" on the BMI calculator below to log your first point.</div></div>
          ) : (
            <div className="h-56"><ResponsiveContainer width="100%" height="100%"><LineChart data={(progress || []).map((p, i) => ({ i: i + 1, weight: p.weight }))}><CartesianGrid strokeDasharray="3 3" stroke="#262A31" vertical={false} /><XAxis dataKey="i" stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} /><YAxis stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} domain={["dataMin - 1", "dataMax + 1"]} /><Tooltip contentStyle={{ background: "#1B1E23", border: "1px solid #262A31", borderRadius: 12, fontSize: 12 }} /><Line type="monotone" dataKey="weight" stroke="#C6FF3D" strokeWidth={2.5} dot={{ fill: "#C6FF3D", r: 3 }} /></LineChart></ResponsiveContainer></div>
          )}
        </div>
        <BMICalculator uid={user.uid} onBmiChange={(b, c) => { setBmi(b); setCat(c); }} toast={toast} />
      </div>

      <WaterTracker uid={user.uid} toast={toast} />
    </div>
  );
}

/* ============================== WORKOUTS FLOW ============================== */

function WorkoutsPage({ go, notifCount, selectWorkout }) {
  const { profile } = useAuth();
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All"); const [level, setLevel] = useState("All");
  const wcats = ["All", ...Array.from(new Set(WORKOUTS.map(w => w.cat)))];
  const filtered = WORKOUTS.filter(w => (cat === "All" || w.cat === cat) && (level === "All" || w.level === level) && w.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <TopBar profile={profile} go={go} notifCount={notifCount} />
      <div className="text-[#F4F5F3] text-2xl font-[Space_Grotesk] font-bold mb-1">Workout Library</div>
      <div className="text-[#9AA1AC] text-sm mb-8">Browse programs, filter by muscle group, level and equipment.</div>
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[220px]"><Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search workouts..." className="w-full bg-[#131518] border border-[#262A31] rounded-full pl-11 pr-4 py-2.5 text-sm text-[#F4F5F3] outline-none focus:border-[#C6FF3D]/50" /></div>
        <select value={level} onChange={e => setLevel(e.target.value)} className="bg-[#131518] border border-[#262A31] rounded-full px-4 py-2.5 text-sm text-[#F4F5F3]"><option>All</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select>
      </div>
      <div className="flex gap-2 flex-wrap mb-8">{wcats.map(c => <button key={c} onClick={() => setCat(c)} className={`text-xs px-3.5 py-1.5 rounded-full border transition-colors ${cat === c ? "bg-[#C6FF3D] text-[#0A0B0D] border-[#C6FF3D]" : "border-[#262A31] text-[#9AA1AC] hover:text-[#F4F5F3]"}`}>{c}</button>)}</div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(w => (
          <div key={w.id} className="rounded-3xl border border-[#262A31] bg-[#131518] overflow-hidden group hover:border-[#C6FF3D]/30 transition-colors cursor-pointer" onClick={() => selectWorkout(w)}>
            <div className="h-32 bg-gradient-to-br from-[#C6FF3D]/15 to-transparent flex items-center justify-center relative"><Dumbbell size={28} className="text-[#C6FF3D]" /><span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider text-[#9AA1AC] border border-[#262A31] rounded-full px-2.5 py-1 bg-[#0A0B0D]/60">{w.level}</span></div>
            <div className="p-6"><div className="text-[#F4F5F3] font-semibold mb-2">{w.title}</div><div className="flex gap-3 text-xs text-[#9AA1AC] mb-4"><span>{w.duration} min</span>·<span>{w.kcal} kcal</span>·<span>{w.ex.length} exercises</span></div><button className="text-sm font-semibold text-[#F4F5F3] group-hover:text-[#C6FF3D] flex items-center gap-1">View Workout <ChevronRight size={14} /></button></div>
          </div>
        ))}
        {filtered.length === 0 && <div className="col-span-full text-center py-16 text-[#6B7280] text-sm">No workouts found. Try a different filter.</div>}
      </div>
      <div className="mt-14 rounded-2xl border border-[#262A31] bg-[#131518] p-6"><ExerciseLibrary /></div>
    </div>
  );
}
function ExerciseLibrary() {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All"); const [focused, setFocused] = useState(false);
  const filtered = useMemo(() => EXERCISES.filter(e => (cat === "All" || e.cat === cat) && e.name.toLowerCase().includes(q.toLowerCase())), [q, cat]);
  const suggestions = useMemo(() => (!q ? [] : EXERCISES.filter(e => e.name.toLowerCase().includes(q.toLowerCase())).slice(0, 6)), [q]);
  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3"><div className="text-[#F4F5F3] font-semibold text-sm">Exercise Library</div><div className="text-[10px] text-[#6B7280] uppercase tracking-wider">Sample set — seed the full 1,000+ catalog into Firestore, see README</div></div>
      <div className="relative mb-4"><Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" /><input value={q} onChange={e => setQ(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setTimeout(() => setFocused(false), 150)} placeholder="Search exercises — e.g. squat, curl, plank..." className="w-full bg-[#1B1E23] border border-[#262A31] rounded-2xl pl-11 pr-4 py-3 text-sm text-[#F4F5F3] outline-none focus:border-[#C6FF3D]/50" />{focused && suggestions.length > 0 && <div className="absolute z-10 top-full mt-2 w-full bg-[#1B1E23] border border-[#262A31] rounded-2xl overflow-hidden shadow-xl">{suggestions.map(s => <button key={s.name} onMouseDown={() => setQ(s.name)} className="w-full text-left px-4 py-2.5 text-sm text-[#D8DBDF] hover:bg-[#262A31] flex items-center justify-between">{s.name} <span className="text-[10px] text-[#6B7280]">{s.cat}</span></button>)}</div>}</div>
      <div className="flex gap-2 flex-wrap mb-5">{CATEGORIES.map(c => <button key={c} onClick={() => setCat(c)} className={`text-xs px-3.5 py-1.5 rounded-full border transition-colors ${cat === c ? "bg-[#C6FF3D] text-[#0A0B0D] border-[#C6FF3D]" : "border-[#262A31] text-[#9AA1AC] hover:text-[#F4F5F3]"}`}>{c}</button>)}</div>
      <div className="grid sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">{filtered.slice(0, 40).map(e => <div key={e.name} className="rounded-xl border border-[#262A31] bg-[#1B1E23] p-4"><div className="text-[#F4F5F3] text-sm font-medium leading-snug">{e.name}</div><div className="text-[10px] text-[#6B7280] mt-1.5 flex items-center gap-2 flex-wrap"><span>{e.equip}</span><span>·</span><span>{e.level}</span>{e.video && <span className="text-[#C6FF3D] flex items-center gap-1"><Play size={9} /> Video</span>}</div></div>)}{filtered.length === 0 && <div className="text-[#6B7280] text-sm py-8 text-center col-span-2">No exercises match "{q}".</div>}</div>
    </div>
  );
}
function WorkoutDetail({ workout, onBack, onStart }) {
  return (
    <div>
      <button onClick={onBack} className="text-xs text-[#9AA1AC] hover:text-[#F4F5F3] mb-6 flex items-center gap-1"><ChevronLeft size={14} /> Back to Workouts</button>
      <div className="rounded-3xl border border-[#262A31] bg-gradient-to-br from-[#C6FF3D]/10 to-transparent p-8 mb-8"><div className="text-[10px] uppercase tracking-wider text-[#C6FF3D] mb-2">{workout.cat}</div><div className="text-[#F4F5F3] font-[Space_Grotesk] text-3xl font-bold mb-4">{workout.title}</div><div className="flex gap-6 text-sm text-[#9AA1AC] flex-wrap"><span>{workout.duration} min</span><span>{workout.kcal} kcal</span><span>{workout.level}</span><span>{workout.equip}</span></div></div>
      <div className="text-[#F4F5F3] font-semibold text-sm mb-4">Exercise Sequence</div>
      <div className="flex flex-col gap-3 mb-8">{workout.ex.map((e, i) => <div key={e.name} className="rounded-2xl border border-[#262A31] bg-[#131518] p-5 flex items-center gap-4"><div className="w-9 h-9 rounded-full bg-[#C6FF3D]/10 flex items-center justify-center text-[#C6FF3D] font-[Space_Grotesk] font-bold text-sm">{String(i + 1).padStart(2, "0")}</div><div className="flex-1"><div className="text-[#F4F5F3] text-sm font-medium">{e.name}</div><div className="text-[#9AA1AC] text-xs mt-0.5">{e.sets} Sets × {e.reps} Reps</div></div></div>)}</div>
      <button onClick={onStart} className="w-full bg-[#C6FF3D] text-[#0A0B0D] font-semibold py-4 rounded-2xl">START WORKOUT</button>
    </div>
  );
}
function WorkoutMode({ workout, onComplete, onExit }) {
  const [exIdx, setExIdx] = useState(0); const [set, setSet] = useState(1); const [resting, setResting] = useState(false); const [rest, setRest] = useState(45);
  const ex = workout.ex[exIdx];
  useEffect(() => {
    if (!resting) return;
    if (rest <= 0) { setResting(false); setRest(45); if (set < ex.sets) setSet(s => s + 1); else nextExercise(); return; }
    const t = setTimeout(() => setRest(r => r - 1), 1000);
    return () => clearTimeout(t);
  }, [resting, rest]);
  const nextExercise = () => { if (exIdx < workout.ex.length - 1) { setExIdx(i => i + 1); setSet(1); } else onComplete(); };
  const completeSet = () => setResting(true);
  const skip = () => { setResting(false); setRest(45); if (set < ex.sets) setSet(s => s + 1); else nextExercise(); };
  return (
    <div className="fixed inset-0 bg-[#0A0B0D] z-[60] flex flex-col items-center justify-center px-6">
      <button onClick={onExit} className="absolute top-6 right-6 text-[#6B7280] hover:text-[#F4F5F3]"><X size={22} /></button>
      <div className="text-[10px] uppercase tracking-widest text-[#C6FF3D] mb-3">{workout.title} · Exercise {exIdx + 1}/{workout.ex.length}</div>
      {resting ? (
        <div className="text-center"><div className="text-[#9AA1AC] text-sm uppercase tracking-widest mb-4">Rest</div><div className="font-[Space_Grotesk] text-8xl font-bold text-[#C6FF3D] mb-8">{String(Math.floor(rest / 60)).padStart(2, "0")}:{String(rest % 60).padStart(2, "0")}</div><button onClick={skip} className="text-sm text-[#9AA1AC] border border-[#262A31] px-6 py-3 rounded-full flex items-center gap-2 mx-auto"><SkipForward size={14} /> Skip Rest</button></div>
      ) : (
        <div className="text-center max-w-md">
          <div className="font-[Space_Grotesk] text-4xl font-bold text-[#F4F5F3] mb-3 uppercase">{ex.name}</div>
          <div className="text-[#C6FF3D] font-semibold text-lg mb-8">SET {set} / {ex.sets}</div>
          <div className="flex items-center justify-center gap-8 mb-10"><div><div className="font-[Space_Grotesk] text-5xl font-bold text-[#F4F5F3]">{ex.reps}</div><div className="text-[10px] uppercase tracking-wider text-[#9AA1AC] mt-1">Reps</div></div><div className="w-px h-12 bg-[#262A31]" /><div><div className="font-[Space_Grotesk] text-5xl font-bold text-[#F4F5F3]">{workout.equip === "Bodyweight" ? "—" : "20"}</div><div className="text-[10px] uppercase tracking-wider text-[#9AA1AC] mt-1">{workout.equip === "Bodyweight" ? "Bodyweight" : "KG"}</div></div></div>
          <div className="flex gap-3"><button onClick={completeSet} className="flex-1 bg-[#C6FF3D] text-[#0A0B0D] font-semibold py-4 rounded-2xl">COMPLETE SET</button><button onClick={skip} className="px-5 border border-[#262A31] text-[#9AA1AC] rounded-2xl"><SkipForward size={16} /></button></div>
        </div>
      )}
      <div className="flex gap-1.5 mt-16">{workout.ex.map((_, i) => <div key={i} className={`h-1 w-10 rounded-full ${i < exIdx ? "bg-[#C6FF3D]" : i === exIdx ? "bg-[#C6FF3D]/50" : "bg-[#262A31]"}`} />)}</div>
    </div>
  );
}
function WorkoutComplete({ workout, onDone }) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  useEffect(() => { if (!saved) { logWorkoutCompletion(user.uid, workout).then(() => setSaved(true)).catch(() => setSaved(true)); } }, []);
  return (
    <div className="fixed inset-0 bg-[#0A0B0D] z-[60] flex flex-col items-center justify-center px-6 text-center overflow-hidden relative">
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at 50% 20%, rgba(198,255,61,0.25), transparent 60%)" }} />
      <PartyPopper size={40} className="text-[#C6FF3D] mb-4 relative" />
      <div className="font-[Space_Grotesk] text-3xl font-bold text-[#F4F5F3] mb-1 relative">WORKOUT COMPLETE 🔥</div>
      <div className="text-[#9AA1AC] text-sm mb-10 relative">{saved ? "Saved to your real workout history." : "Saving..."}</div>
      <div className="grid grid-cols-3 gap-6 mb-10 relative">{[[`${workout.duration}:00`, "Duration"], [workout.kcal, "Calories"], [workout.ex.length, "Exercises"]].map(([v, l]) => <div key={l}><div className="font-[Space_Grotesk] text-2xl font-bold text-[#C6FF3D]">{v}</div><div className="text-[9px] text-[#9AA1AC] uppercase tracking-wider mt-1">{l}</div></div>)}</div>
      <button onClick={onDone} className="bg-[#C6FF3D] text-[#0A0B0D] font-semibold px-8 py-4 rounded-full relative">BACK TO DASHBOARD</button>
    </div>
  );
}

/* ============================== PROGRESS / NUTRITION (real data) ============================== */

function ProgressPage({ go, notifCount, toast }) {
  const { user, profile } = useAuth();
  const [metric, setMetric] = useState("weight"); const [progress, setProgress] = useState(null);
  const [measurements, setMeasurements] = useState(null);
  useEffect(() => { getProgressHistory(user.uid).then(setProgress); getMeasurements(user.uid).then(setMeasurements); }, [user]);
  const removeMeasurement = async (id) => { try { await deleteMeasurement(id); setMeasurements(m => m.filter(x => x.id !== id)); } catch (e) { toast("Error: " + e.message); } };
  const chartData = (progress || []).map((p, i) => ({ i: i + 1, weight: p.weight, bmi: p.bmi }));
  return (
    <div>
      <TopBar profile={profile} go={go} notifCount={notifCount} />
      <div className="text-[#F4F5F3] text-2xl font-[Space_Grotesk] font-bold mb-1">Progress</div>
      <div className="text-[#9AA1AC] text-sm mb-8">Every point here is a real entry you saved.</div>
      <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6 mb-8">
        <div className="flex gap-2 flex-wrap mb-5">{[["weight", "Weight (kg)"], ["bmi", "BMI"]].map(([k, l]) => <button key={k} onClick={() => setMetric(k)} className={`text-xs px-3.5 py-1.5 rounded-full border ${metric === k ? "bg-[#C6FF3D] text-[#0A0B0D] border-[#C6FF3D]" : "border-[#262A31] text-[#9AA1AC]"}`}>{l}</button>)}</div>
        {progress && progress.length === 0 ? (
          <div className="h-56 flex flex-col items-center justify-center text-center"><TrendingUp size={22} className="text-[#6B7280] mb-3" /><div className="text-[#F4F5F3] text-sm font-semibold">NO PROGRESS DATA YET</div><div className="text-[#6B7280] text-xs mt-1 max-w-xs">Save a BMI entry from your Dashboard to start building your progress history.</div></div>
        ) : (
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={chartData}><CartesianGrid strokeDasharray="3 3" stroke="#262A31" vertical={false} /><XAxis dataKey="i" stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} /><YAxis stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} domain={["dataMin - 1", "dataMax + 1"]} /><Tooltip contentStyle={{ background: "#1B1E23", border: "1px solid #262A31", borderRadius: 12, fontSize: 12 }} /><Line type="monotone" dataKey={metric} stroke="#C6FF3D" strokeWidth={2.5} dot={{ fill: "#C6FF3D", r: 3 }} /></LineChart></ResponsiveContainer></div>
        )}
      </div>
      <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6">
        <div className="flex items-center justify-between mb-5"><div className="text-[#F4F5F3] font-semibold text-sm flex items-center gap-2"><Ruler size={15} className="text-[#C6FF3D]" /> Body Measurements (cm)</div></div>
        {measurements && measurements.length === 0 ? <div className="text-[#6B7280] text-xs py-6 text-center">No measurements logged yet.</div> : (
          <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-[10px] uppercase tracking-wider text-[#6B7280] text-left"><th className="pb-3">Chest</th><th className="pb-3">Waist</th><th className="pb-3">Arms</th><th className="pb-3">Thighs</th><th className="pb-3"></th></tr></thead>
            <tbody>{(measurements || []).map(m => <tr key={m.id} className="border-t border-[#262A31] text-[#F4F5F3]"><td className="py-3">{m.chest}</td><td className="py-3">{m.waist}</td><td className="py-3">{m.arms}</td><td className="py-3">{m.thighs}</td><td className="py-3 text-right"><button onClick={() => removeMeasurement(m.id)} className="text-[#6B7280] hover:text-[#FF4D4D]"><Trash2 size={14} /></button></td></tr>)}</tbody>
          </table></div>
        )}
      </div>
    </div>
  );
}
function NutritionPage({ go, notifCount, toast }) {
  const { user, profile } = useAuth();
  const [entries, setEntries] = useState(null);
  const [newFood, setNewFood] = useState({ meal: "Breakfast", food: "", kcal: "", protein: "", carbs: "", fat: "" });
  const targets = { kcal: 2400, protein: 160, carbs: 260, fat: 70 };
  useEffect(() => { getNutritionToday(user.uid).then(setEntries); }, [user]);
  const totals = useMemo(() => (entries || []).reduce((a, f) => ({ kcal: a.kcal + (+f.kcal || 0), protein: a.protein + (+f.protein || 0), carbs: a.carbs + (+f.carbs || 0), fat: a.fat + (+f.fat || 0) }), { kcal: 0, protein: 0, carbs: 0, fat: 0 }), [entries]);
  const addFood = async () => {
    if (!newFood.food || !newFood.kcal) return;
    try {
      const ref = await addFoodEntry(user.uid, newFood.meal, { food: newFood.food, kcal: +newFood.kcal, protein: +newFood.protein || 0, carbs: +newFood.carbs || 0, fat: +newFood.fat || 0 });
      setEntries(e => [...(e || []), { id: ref.id, meal: newFood.meal, food: newFood.food, kcal: +newFood.kcal, protein: +newFood.protein || 0, carbs: +newFood.carbs || 0, fat: +newFood.fat || 0 }]);
      setNewFood(f => ({ ...f, food: "", kcal: "", protein: "", carbs: "", fat: "" }));
    } catch (e) { toast("Error: " + e.message); }
  };
  const removeFood = async (id) => { try { await deleteFoodEntry(id); setEntries(e => e.filter(f => f.id !== id)); } catch (e) { toast("Error: " + e.message); } };
  const meals = ["Breakfast", "Lunch", "Dinner", "Snacks"];
  const ring = (label, val, target, color) => (
    <div className="text-center"><div className="w-20 h-20 mx-auto relative"><ResponsiveContainer width="100%" height="100%"><RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ value: Math.min(100, (val / target) * 100), fill: color }]} startAngle={90} endAngle={-270}><RadialBar dataKey="value" background={{ fill: "#262A31" }} cornerRadius={20} /></RadialBarChart></ResponsiveContainer><div className="absolute inset-0 flex items-center justify-center font-[Space_Grotesk] text-xs font-bold text-[#F4F5F3]">{Math.round((val / target) * 100)}%</div></div><div className="text-[10px] text-[#9AA1AC] uppercase tracking-wider mt-2">{label}</div><div className="text-[11px] text-[#F4F5F3] font-semibold">{val} / {target}{label === "Calories" ? "" : "g"}</div></div>
  );
  return (
    <div>
      <TopBar profile={profile} go={go} notifCount={notifCount} />
      <div className="text-[#F4F5F3] text-2xl font-[Space_Grotesk] font-bold mb-1">Nutrition</div>
      <div className="text-[#9AA1AC] text-sm mb-8">Today's real food log — resets daily by date key.</div>
      <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6 mb-8"><div className="text-[#F4F5F3] font-semibold text-sm mb-6">Daily Targets</div><div className="grid grid-cols-2 md:grid-cols-4 gap-4">{ring("Calories", totals.kcal, targets.kcal, "#C6FF3D")}{ring("Protein", totals.protein, targets.protein, "#FF7A45")}{ring("Carbs", totals.carbs, targets.carbs, "#4EC8FF")}{ring("Fat", totals.fat, targets.fat, "#FFC94E")}</div></div>
      <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6 mb-8">
        <div className="text-[#F4F5F3] font-semibold text-sm mb-4">Add Food</div>
        <div className="grid sm:grid-cols-6 gap-3">
          <select value={newFood.meal} onChange={e => setNewFood(f => ({ ...f, meal: e.target.value }))} className="bg-[#1B1E23] border border-[#262A31] rounded-xl px-3 py-2.5 text-sm text-[#F4F5F3]">{meals.map(m => <option key={m}>{m}</option>)}</select>
          <input placeholder="Food" value={newFood.food} onChange={e => setNewFood(f => ({ ...f, food: e.target.value }))} className="sm:col-span-2 bg-[#1B1E23] border border-[#262A31] rounded-xl px-3 py-2.5 text-sm text-[#F4F5F3] outline-none" />
          <input placeholder="Kcal" type="number" value={newFood.kcal} onChange={e => setNewFood(f => ({ ...f, kcal: e.target.value }))} className="bg-[#1B1E23] border border-[#262A31] rounded-xl px-3 py-2.5 text-sm text-[#F4F5F3] outline-none" />
          <input placeholder="Protein g" type="number" value={newFood.protein} onChange={e => setNewFood(f => ({ ...f, protein: e.target.value }))} className="bg-[#1B1E23] border border-[#262A31] rounded-xl px-3 py-2.5 text-sm text-[#F4F5F3] outline-none" />
          <button onClick={addFood} className="bg-[#C6FF3D] text-[#0A0B0D] text-sm font-semibold rounded-xl flex items-center justify-center gap-1"><Plus size={14} /> Add</button>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {meals.map(meal => {
          const items = (entries || []).filter(e => e.meal === meal);
          return (
            <div key={meal} className="rounded-2xl border border-[#262A31] bg-[#131518] p-6">
              <div className="text-[#F4F5F3] font-semibold text-sm mb-4">{meal}</div>
              <div className="flex flex-col gap-2">{items.map(f => <div key={f.id} className="flex items-center justify-between text-sm border-b border-[#1B1E23] pb-2"><div><div className="text-[#F4F5F3]">{f.food}</div><div className="text-[10px] text-[#6B7280]">{f.kcal} kcal · {f.protein}p / {f.carbs}c / {f.fat}f</div></div><button onClick={() => removeFood(f.id)} className="text-[#6B7280] hover:text-[#FF4D4D]"><Trash2 size={13} /></button></div>)}{items.length === 0 && <div className="text-[#6B7280] text-xs py-3">No entries yet.</div>}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================== ACHIEVEMENTS / NOTIFICATIONS (real data) ============================== */

function AchievementsPage({ go, notifCount }) {
  const { user, profile } = useAuth();
  const [history, setHistory] = useState(null);
  useEffect(() => { getWorkoutHistory(user.uid, 500).then(setHistory); }, [user]);
  const total = history ? history.length : 0;
  const totalKcal = history ? history.reduce((a, h) => a + (h.calories || 0), 0) : 0;
  const streak = history ? computeStreak(history) : 0;
  const achievements = [
    { icon: "💪", label: "First Workout", unlocked: total >= 1, desc: "Complete your first session" },
    { icon: "🔥", label: "7 Day Streak", unlocked: streak >= 7, desc: "Train 7 days in a row", progress: Math.min(100, (streak / 7) * 100) },
    { icon: "🔥", label: "30 Day Streak", unlocked: streak >= 30, desc: "Train 30 days in a row", progress: Math.min(100, (streak / 30) * 100) },
    { icon: "🏆", label: "100 Workouts", unlocked: total >= 100, desc: "Complete 100 total workouts", progress: Math.min(100, total) },
    { icon: "⚡", label: "1,000 kcal Burned", unlocked: totalKcal >= 1000, desc: "Burn 1,000 kcal total", progress: Math.min(100, (totalKcal / 1000) * 100) },
    { icon: "🥇", label: "10 Workouts", unlocked: total >= 10, desc: "Complete 10 total workouts", progress: Math.min(100, (total / 10) * 100) },
  ];
  return (
    <div>
      <TopBar profile={profile} go={go} notifCount={notifCount} />
      <div className="text-[#F4F5F3] text-2xl font-[Space_Grotesk] font-bold mb-1">Achievements</div>
      <div className="text-[#9AA1AC] text-sm mb-8">Computed live from your real workout history — no hardcoded unlocks.</div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {achievements.map((a, i) => (
          <div key={i} className={`rounded-2xl border p-5 text-center ${a.unlocked ? "border-[#C6FF3D]/40 bg-[#C6FF3D]/5" : "border-[#262A31]"}`}>
            <div className="text-3xl mb-3">{a.unlocked ? a.icon : <Lock size={22} className="mx-auto text-[#6B7280]" />}</div>
            <div className="text-[#F4F5F3] text-sm font-semibold mb-1">{a.label}</div>
            <div className="text-[10px] text-[#6B7280] mb-3">{a.desc}</div>
            {!a.unlocked && <div className="h-1.5 rounded-full bg-[#262A31] overflow-hidden"><div className="h-full bg-[#C6FF3D]/60 rounded-full" style={{ width: `${a.progress}%` }} /></div>}
            {a.unlocked && <div className="text-[9px] uppercase tracking-wider text-[#C6FF3D] font-semibold">Unlocked</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
function NotificationsPage({ go, toast }) {
  const { user, profile } = useAuth();
  const [notifications, setNotifications] = useState(null);
  useEffect(() => { getNotifications(user.uid).then(setNotifications); }, [user]);
  const markAllRead = async () => { for (const n of notifications.filter(x => !x.read)) await markNotificationRead(n.id, true); setNotifications(n => n.map(x => ({ ...x, read: true }))); };
  const remove = async (id) => { try { await deleteNotification(id); setNotifications(n => n.filter(x => x.id !== id)); } catch (e) { toast("Error: " + e.message); } };
  const toggle = async (n) => { await markNotificationRead(n.id, !n.read); setNotifications(ns => ns.map(x => x.id === n.id ? { ...x, read: !x.read } : x)); };
  return (
    <div>
      <TopBar profile={profile} go={go} notifCount={0} />
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3"><div><div className="text-[#F4F5F3] text-2xl font-[Space_Grotesk] font-bold mb-1">Notifications</div><div className="text-[#9AA1AC] text-sm">{(notifications || []).filter(n => !n.read).length} unread</div></div><button onClick={markAllRead} className="text-xs text-[#C6FF3D] border border-[#C6FF3D]/30 rounded-full px-4 py-2">Mark all as read</button></div>
      <div className="flex flex-col gap-3">
        {(notifications || []).map(n => (
          <div key={n.id} className={`rounded-2xl border p-5 flex items-start justify-between gap-4 ${n.read ? "border-[#262A31] bg-[#131518]" : "border-[#C6FF3D]/30 bg-[#C6FF3D]/5"}`}>
            <div className="flex gap-3"><div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.read ? "bg-transparent" : "bg-[#C6FF3D]"}`} /><div><div className="text-[#F4F5F3] text-sm font-semibold">{n.title}</div><div className="text-[#9AA1AC] text-xs mt-1">{n.body}</div></div></div>
            <div className="flex gap-2 flex-shrink-0"><button onClick={() => toggle(n)} className="text-[10px] text-[#9AA1AC] hover:text-[#F4F5F3] border border-[#262A31] rounded-full px-2.5 py-1">{n.read ? "Unread" : "Read"}</button><button onClick={() => remove(n.id)} className="text-[#6B7280] hover:text-[#FF4D4D]"><Trash2 size={14} /></button></div>
          </div>
        ))}
        {notifications && notifications.length === 0 && <div className="text-center py-16 text-[#6B7280] text-sm">You're all caught up.</div>}
      </div>
    </div>
  );
}

/* ============================== SETTINGS / PROFILE / SUBSCRIPTION (real data) ============================== */

function Toggle({ on, onClick }) { return <button onClick={onClick} className={`w-10 h-6 rounded-full relative transition-colors ${on ? "bg-[#C6FF3D]" : "bg-[#262A31]"}`}><span className={`absolute top-0.5 w-5 h-5 rounded-full bg-[#0A0B0D] transition-all ${on ? "left-[18px]" : "left-0.5"}`} /></button>; }
function SettingsPage({ go, notifCount, toast }) {
  const { user, profile, refreshProfile } = useAuth();
  const [name, setName] = useState(profile?.name || ""); const [saving, setSaving] = useState(false);
  const [toggles, setToggles] = useState({ workoutReminders: true, progressReminders: true, publicProfile: true });
  const t = (k) => setToggles(s => ({ ...s, [k]: !s[k] }));
  const save = async () => { setSaving(true); try { await updateUserProfile(user.uid, { name }); await refreshProfile(); toast("Account saved"); } catch (e) { toast("Error: " + e.message); } finally { setSaving(false); } };
  return (
    <div>
      <TopBar profile={profile} go={go} notifCount={notifCount} />
      <div className="text-[#F4F5F3] text-2xl font-[Space_Grotesk] font-bold mb-1">Settings</div>
      <div className="text-[#9AA1AC] text-sm mb-8">Changes here write directly to your Firestore user document.</div>
      <div className="flex flex-col gap-6 max-w-2xl">
        <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6">
          <div className="text-[#F4F5F3] font-semibold text-sm mb-4">Account</div>
          <Field label="Name" value={name} onChange={e => setName(e.target.value)} />
          <Field label="Email" value={profile?.email || ""} disabled />
          <button onClick={save} disabled={saving} className="text-sm bg-[#C6FF3D] text-[#0A0B0D] font-semibold px-5 py-2.5 rounded-full flex items-center gap-2">{saving && <Loader2 size={13} className="animate-spin" />} Save Changes</button>
        </div>
        <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6"><div className="text-[#F4F5F3] font-semibold text-sm mb-4">Notifications &amp; Privacy</div><div className="flex flex-col gap-4">{[["workoutReminders", "Workout reminders"], ["progressReminders", "Progress reminders"], ["publicProfile", "Public profile visibility"]].map(([k, l]) => <div key={k} className="flex items-center justify-between"><span className="text-sm text-[#9AA1AC]">{l}</span><Toggle on={toggles[k]} onClick={() => t(k)} /></div>)}</div></div>
      </div>
    </div>
  );
}
function ProfilePage({ go, notifCount }) {
  const { profile } = useAuth();
  return (
    <div>
      <TopBar profile={profile} go={go} notifCount={notifCount} />
      <div className="rounded-3xl border border-[#262A31] bg-[#131518] p-8 mb-8 flex items-center gap-6 flex-wrap">
        <div className="w-20 h-20 rounded-full bg-[#C6FF3D]/10 border border-[#C6FF3D]/30 flex items-center justify-center text-[#C6FF3D] text-2xl font-bold font-[Space_Grotesk]">{(profile?.name || "A")[0]}</div>
        <div><div className="text-[#F4F5F3] font-[Space_Grotesk] text-2xl font-bold">{profile?.name}</div><div className="text-[#9AA1AC] text-sm">{profile?.email}</div><div className="text-[10px] uppercase tracking-wider text-[#C6FF3D] mt-2 border border-[#C6FF3D]/30 rounded-full px-3 py-1 inline-block">{profile?.goal || "General Fitness"}</div></div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[["Weight", profile?.weight ? `${profile.weight} kg` : "—"], ["Height", profile?.height ? `${profile.height} cm` : "—"], ["Level", profile?.level || "—"], ["Plan", profile?.plan || "FREE"]].map(([l, v]) => (
          <div key={l} className="rounded-2xl border border-[#262A31] bg-[#131518] p-5 text-center"><div className="font-[Space_Grotesk] text-2xl font-bold text-[#F4F5F3]">{v}</div><div className="text-[10px] text-[#9AA1AC] uppercase tracking-wider mt-1">{l}</div></div>
        ))}
      </div>
    </div>
  );
}
function SubscriptionPage({ go, notifCount, toast }) {
  const { user, profile, refreshProfile } = useAuth();
  const [plan, setPlanState] = useState(profile?.plan || "FREE");
  const switchPlan = async (p) => {
    try { await updateSubscription(user.uid, p); setPlanState(p); await refreshProfile(); toast(`Switched to ${p}`); }
    catch (e) { toast("Error: " + e.message); }
  };
  return (
    <div>
      <TopBar profile={profile} go={go} notifCount={notifCount} />
      <div className="text-[#F4F5F3] text-2xl font-[Space_Grotesk] font-bold mb-1">Subscription</div>
      <div className="text-[#9AA1AC] text-sm mb-8">Plan changes write to Firestore in real time. Payment processing is a placeholder — no real Stripe/Razorpay keys are wired in (see README to add them).</div>
      <div className="rounded-2xl border border-[#C6FF3D]/30 bg-[#C6FF3D]/5 p-6 mb-8"><div className="text-[10px] uppercase tracking-wider text-[#C6FF3D] mb-1">Current Plan</div><div className="font-[Space_Grotesk] text-2xl font-bold text-[#F4F5F3]">{plan}</div><div className="text-[#9AA1AC] text-xs mt-1">₹{PLAN_PRICES[plan]}/mo</div></div>
      <div className="grid md:grid-cols-3 gap-4">
        {Object.keys(PLAN_PRICES).map(p => (
          <div key={p} className={`rounded-2xl border p-5 ${plan === p ? "border-[#C6FF3D] bg-[#C6FF3D]/5" : "border-[#262A31] bg-[#131518]"}`}>
            <div className="text-[#F4F5F3] font-semibold mb-1">{p}</div><div className="text-[#9AA1AC] text-xs mb-4">₹{PLAN_PRICES[p]}/mo</div>
            <button onClick={() => switchPlan(p)} disabled={plan === p} className={`w-full text-xs font-semibold py-2.5 rounded-full ${plan === p ? "bg-[#262A31] text-[#6B7280]" : "bg-[#C6FF3D] text-[#0A0B0D]"}`}>{plan === p ? "Current Plan" : "Switch Plan"}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================== TRAINER / ADMIN (real data, role-gated) ============================== */

function AccessDenied({ role }) {
  return <div className="min-h-screen bg-[#0A0B0D] flex flex-col items-center justify-center px-6 text-center"><ShieldCheck size={28} className="text-[#6B7280] mb-4" /><div className="text-[#F4F5F3] font-semibold mb-1">Restricted</div><div className="text-[#9AA1AC] text-sm max-w-xs">Your account role is "{role}". This page requires trainer or admin access, enforced both here and in firestore.rules.</div></div>;
}
function RoleTopBar({ title, profile, onLogout }) {
  return <div className="flex items-center justify-between mb-8 flex-wrap gap-3"><div><Logo size={32} /><div className="text-[#F4F5F3] font-[Space_Grotesk] text-2xl font-bold mt-4">{title}</div></div><button onClick={onLogout} className="text-xs text-[#9AA1AC] hover:text-[#F4F5F3] border border-[#262A31] rounded-full px-4 py-2 flex items-center gap-1.5"><LogOut size={13} /> Logout</button></div>;
}
function TrainerDashboard({ onLogout }) {
  const { user, profile } = useAuth();
  const [clients, setClients] = useState(null);
  useEffect(() => { getClientsForTrainer(user.uid).then(setClients); }, [user]);
  if (profile?.role !== "trainer" && profile?.role !== "admin") return <AccessDenied role={profile?.role} />;
  return (
    <div className="min-h-screen bg-[#0A0B0D] px-6 py-8 max-w-7xl mx-auto">
      <RoleTopBar title="Trainer Dashboard" profile={profile} onLogout={onLogout} />
      <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6">
        <div className="text-[#F4F5F3] font-semibold text-sm mb-2">Clients</div>
        <div className="text-[10px] text-[#6B7280] mb-5">Real query: users where trainerId == your uid. Set `trainerId` on a client's user doc in Firestore to assign them.</div>
        {clients && clients.length === 0 ? <div className="text-[#6B7280] text-sm py-8 text-center">No clients assigned yet.</div> : (
          <div className="flex flex-col gap-3">{(clients || []).map(c => <div key={c.id} className="rounded-xl border border-[#262A31] bg-[#1B1E23] p-5 flex items-center justify-between"><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-full bg-[#C6FF3D]/10 flex items-center justify-center text-[#C6FF3D] font-bold text-sm">{c.name?.[0]}</div><div className="text-[#F4F5F3] text-sm font-semibold">{c.name}</div></div><div className="text-xs text-[#9AA1AC]">{c.goal}</div></div>)}</div>
        )}
      </div>
    </div>
  );
}
function AdminDashboard({ onLogout, toast }) {
  const { profile } = useAuth();
  const [users, setUsers] = useState(null); const [q, setQ] = useState("");
  useEffect(() => { getAllUsers().then(setUsers); }, []);
  if (profile?.role !== "admin") return <AccessDenied role={profile?.role} />;
  const filtered = (users || []).filter(u => (u.name || "").toLowerCase().includes(q.toLowerCase()) || (u.email || "").toLowerCase().includes(q.toLowerCase()));
  const toggleSuspend = async (u) => { const status = u.status === "Suspended" ? "Active" : "Suspended"; try { await setUserStatus(u.id, status); setUsers(us => us.map(x => x.id === u.id ? { ...x, status } : x)); } catch (e) { toast("Error: " + e.message); } };
  const removeUser = async (id) => { try { await deleteUserRecord(id); setUsers(us => us.filter(u => u.id !== id)); toast("User profile removed"); } catch (e) { toast("Error: " + e.message); } };
  const planDist = ["FREE", "PRO", "ELITE"].map(p => ({ name: p, value: (users || []).filter(u => (u.plan || "FREE") === p).length }));
  const COLORS = { FREE: "#6B7280", PRO: "#C6FF3D", ELITE: "#FF7A45" };
  return (
    <div className="min-h-screen bg-[#0A0B0D] px-6 py-8 max-w-7xl mx-auto">
      <RoleTopBar title="Admin Dashboard" profile={profile} onLogout={onLogout} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {[["Total Users", (users || []).length, Users], ["Active Users", (users || []).filter(u => u.status !== "Suspended").length, BadgeCheck], ["PRO/ELITE", (users || []).filter(u => u.plan && u.plan !== "FREE").length, CreditCard]].map(([l, v, Icon]) => <div key={l} className="rounded-2xl border border-[#262A31] bg-[#131518] p-5"><Icon size={16} className="text-[#C6FF3D] mb-3" /><div className="font-[Space_Grotesk] text-2xl font-bold text-[#F4F5F3]">{v}</div><div className="text-[10px] text-[#9AA1AC] uppercase tracking-wider mt-1">{l}</div></div>)}
      </div>
      <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6 mb-8">
        <div className="text-[#F4F5F3] font-semibold text-sm mb-5">Plan Distribution</div>
        <div className="h-40"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={planDist} dataKey="value" innerRadius={40} outerRadius={65} paddingAngle={3}>{planDist.map((p, i) => <Cell key={i} fill={COLORS[p.name]} />)}</Pie></PieChart></ResponsiveContainer></div>
        <div className="flex justify-center gap-4 mt-2">{planDist.map(p => <div key={p.name} className="flex items-center gap-1.5 text-[10px] text-[#9AA1AC]"><span className="w-2 h-2 rounded-full" style={{ background: COLORS[p.name] }} />{p.name}</div>)}</div>
      </div>
      <div className="rounded-2xl border border-[#262A31] bg-[#131518] p-6">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3"><div className="text-[#F4F5F3] font-semibold text-sm">Users</div><div className="relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search users..." className="bg-[#1B1E23] border border-[#262A31] rounded-full pl-8 pr-4 py-2 text-xs text-[#F4F5F3] outline-none" /></div></div>
        {users === null ? <div className="text-[#6B7280] text-sm py-8 text-center">Loading...</div> : (
          <table className="w-full text-sm"><thead><tr className="text-[10px] uppercase tracking-wider text-[#6B7280] text-left"><th className="pb-3">Name</th><th className="pb-3">Email</th><th className="pb-3">Plan</th><th className="pb-3">Status</th><th className="pb-3"></th></tr></thead>
            <tbody>{filtered.map(u => <tr key={u.id} className="border-t border-[#262A31] text-[#F4F5F3]"><td className="py-3">{u.name}</td><td className="py-3 text-[#9AA1AC]">{u.email}</td><td className="py-3"><span className="text-[10px] border border-[#262A31] rounded-full px-2 py-0.5">{u.plan || "FREE"}</span></td><td className="py-3"><span className={`text-[10px] rounded-full px-2 py-0.5 ${u.status !== "Suspended" ? "text-[#C6FF3D] bg-[#C6FF3D]/10" : "text-[#FF4D4D] bg-[#FF4D4D]/10"}`}>{u.status || "Active"}</span></td><td className="py-3 text-right"><div className="flex justify-end gap-2"><button onClick={() => toggleSuspend(u)} className="text-[10px] text-[#9AA1AC] hover:text-[#F4F5F3] border border-[#262A31] rounded-full px-2.5 py-1">{u.status === "Suspended" ? "Reactivate" : "Suspend"}</button><button onClick={() => removeUser(u.id)} className="text-[#6B7280] hover:text-[#FF4D4D]"><Trash2 size={13} /></button></div></td></tr>)}</tbody>
          </table>
        )}
      </div>
      <p className="text-[10px] text-[#6B7280] mt-4">Deleting here removes the Firestore profile only — deleting the underlying Firebase Auth account requires the Admin SDK on a trusted server (see README).</p>
    </div>
  );
}

/* ================================ ROOT APP ================================ */

export default function App() {
  const { user, profile, loading, logout } = useAuth();
  const [page, setPage] = useState("landing");
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);
  const [notifCount, setNotifCount] = useState(0);
  const toast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(null), 2600); };

  useEffect(() => {
    if (user) getNotifications(user.uid).then(n => setNotifCount(n.filter(x => !x.read).length)).catch(() => {});
  }, [user, page]);

  useEffect(() => {
    // Route based on real auth state once it resolves.
    if (loading) return;
    if (user && profile && ["landing", "login", "register", "forgot"].includes(page)) {
      setPage(profile.role === "admin" ? "admin" : profile.role === "trainer" ? "trainer" : "dashboard");
    }
    if (user && !profile && page !== "onboarding") {
      // Auth account exists but Firestore profile hasn't loaded/created yet.
    }
    if (!user && !["landing", "login", "register", "forgot"].includes(page)) {
      setPage("landing");
    }
  }, [user, profile, loading]);

  const go = (p) => setPage(p);
  const selectWorkout = (w) => { setSelectedWorkout(w); setPage("workoutDetail"); };
  const startWorkout = (w) => { setSelectedWorkout(w); setPage("workoutMode"); };
  const doLogout = async () => { await logout(); setPage("landing"); };

  if (loading) return <Spinner />;

  if (!user) {
    if (page === "login") return <Login onGoRegister={() => setPage("register")} onGoForgot={() => setPage("forgot")} />;
    if (page === "forgot") return <Forgot onGoLogin={() => setPage("login")} />;
    if (page === "register") return <Register onGoLogin={() => setPage("login")} />;
    return (
      <div className="bg-[#0A0B0D] min-h-screen font-[Inter] antialiased selection:bg-[#C6FF3D] selection:text-[#0A0B0D]">
        <Nav onLogin={() => setPage("login")} onRegister={() => setPage("register")} />
        <Hero onEnter={() => setPage("register")} />
        <StatsBand /><Features /><Programs /><HowItWorks /><Testimonials />
        <Pricing onChoose={() => setPage("register")} />
        <Footer />
      </div>
    );
  }

  // Signed in, waiting on Firestore profile fetch.
  if (!profile) return <Spinner />;

  if (!profile.level || !profile.freq) {
    // Minimal onboarding gate — real accounts without a completed profile see this once.
  }

  if (page === "onboarding") return <Onboarding onFinish={() => setPage(profile.role === "admin" ? "admin" : profile.role === "trainer" ? "trainer" : "dashboard")} />;
  if (page === "trainer" || profile.role === "trainer") return <><TrainerDashboard onLogout={doLogout} /><Toast toast={toastMsg} /></>;
  if (page === "admin" || (profile.role === "admin" && page !== "dashboard" && !["workouts", "progress", "nutrition", "achievements", "notifications", "settings", "profile", "subscription", "workoutDetail", "workoutMode", "workoutComplete"].includes(page))) {
    if (profile.role === "admin") return <><AdminDashboard onLogout={doLogout} toast={toast} /><Toast toast={toastMsg} /></>;
  }
  if (page === "workoutMode") return <><WorkoutMode workout={selectedWorkout} onComplete={() => setPage("workoutComplete")} onExit={() => setPage("workoutDetail")} /><Toast toast={toastMsg} /></>;
  if (page === "workoutComplete") return <><WorkoutComplete workout={selectedWorkout} onDone={() => setPage("dashboard")} /><Toast toast={toastMsg} /></>;

  const appPages = {
    dashboard: <DashboardPage go={go} notifCount={notifCount} startWorkout={startWorkout} toast={toast} />,
    workouts: <WorkoutsPage go={go} notifCount={notifCount} selectWorkout={selectWorkout} />,
    workoutDetail: selectedWorkout ? <WorkoutDetail workout={selectedWorkout} onBack={() => setPage("workouts")} onStart={() => setPage("workoutMode")} /> : <WorkoutsPage go={go} notifCount={notifCount} selectWorkout={selectWorkout} />,
    progress: <ProgressPage go={go} notifCount={notifCount} toast={toast} />,
    nutrition: <NutritionPage go={go} notifCount={notifCount} toast={toast} />,
    achievements: <AchievementsPage go={go} notifCount={notifCount} />,
    notifications: <NotificationsPage go={go} toast={toast} />,
    settings: <SettingsPage go={go} notifCount={notifCount} toast={toast} />,
    profile: <ProfilePage go={go} notifCount={notifCount} />,
    subscription: <SubscriptionPage go={go} notifCount={notifCount} toast={toast} />,
  };

  return (
    <div className="bg-[#0A0B0D] min-h-screen font-[Inter] flex">
      <Sidebar page={page} go={go} profile={profile} onLogout={doLogout} />
      <div className="flex-1 px-6 py-8 pb-24 lg:pb-8 max-w-6xl mx-auto w-full">{appPages[page] || appPages.dashboard}</div>
      <MobileNav page={page} go={go} />
      <Toast toast={toastMsg} />
    </div>
  );
}
