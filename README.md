# MK's Fit-Pro Tracker — Real Firebase Build

This is the non-demo version: every auth call and every data read/write in this
codebase hits a real Firebase project. There is no mock data layer and no
in-memory state standing in for a backend. It will not run correctly until you
complete the steps below — that's expected, not a bug.

## 1. Create your Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com) → **Add project**.
2. Once created, click the **Web** icon (`</>`) to register a web app. Copy the
   `firebaseConfig` object it shows you.
3. Paste those values into a `.env` file in this project root (copy `.env.example` first):
   ```
   cp .env.example .env
   ```

## 2. Enable Authentication

In the Firebase Console → **Build → Authentication → Sign-in method**:
- Enable **Email/Password**
- Enable **Google** (set a support email when prompted)

## 3. Create the Firestore database

**Build → Firestore Database → Create database**. Start in production mode
(the security rules in `firestore.rules` will govern access — you don't need
test mode).

Deploy the included rules with the Firebase CLI:
```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # point it at this project, use existing firestore.rules
firebase deploy --only firestore:rules,storage:rules
```

## 4. Install and run

```bash
npm install
npm run dev
```

Open the local URL it prints. Register a real account — it creates an actual
Firebase Auth user and an actual Firestore `users/{uid}` document you can see
in the Firebase Console under Firestore Database.

## 5. Deploy

Any static host works since this is a Vite SPA (no server-side code required
for the app itself):
```bash
npm run build
```
Deploy the `dist/` folder to **Vercel**, **Netlify**, or **Firebase Hosting**
(`firebase init hosting` → `firebase deploy`). Set the same `VITE_FIREBASE_*`
environment variables in your host's dashboard — `.env` files are not
committed to git and won't exist on the deployed server otherwise.

## What's real vs. what's a labeled placeholder

**Real (actual Firebase reads/writes):**
- Registration, login, Google sign-in, logout, password reset
- User profile (onboarding data, settings)
- Workout completions → workout history → weekly activity chart & streak
- Progress entries (weight/BMI) → progress chart
- Body measurements
- Water tracker (persists per day)
- Nutrition food log (persists per day)
- Notifications (read/unread, delete)
- Achievements (computed live from your actual workout history — not hardcoded)
- Subscription plan switching (writes to Firestore)
- Admin: user list, suspend/reactivate, delete profile — gated by `role: 'admin'`
  in both the UI and `firestore.rules`
- Trainer: client list via `trainerId` field on user docs

**Explicitly placeholder — these need infrastructure only you can provision:**
- **Payments.** No Stripe/Razorpay keys are wired in. `updateSubscription()`
  changes the plan field in Firestore but does not charge a card. To go live:
  create a Stripe/Razorpay account, add a **server-side** function (Firebase
  Cloud Functions is the natural place) that creates a checkout session using
  your **secret** key — never put a secret key in this frontend code.
- **FitMK assistant.** Currently rule-based (a lookup table keyed on your BMI
  category), not a connected LLM. To make it a real AI assistant, add a Cloud
  Function that calls the Anthropic API with your API key server-side, and
  have the frontend call that function instead of the local `reply()` lookup.
- **Deleting a user's Auth account from the admin panel.** The client SDK can
  only delete the *Firestore profile*. Deleting the actual sign-in credential
  requires the Firebase **Admin SDK**, which must run on a trusted server
  (Cloud Function), because it needs a service account key that must never
  ship to a browser.
- **The 2,000+ exercise catalog.** Only ~30 sample exercises are seeded in
  `src/App.jsx`. Bulk-import your full exercise/video library into a Firestore
  `exercises` collection (a one-time Node script using `firebase-admin` is the
  standard approach) rather than hardcoding it in the frontend bundle.

## Assigning roles (admin/trainer) for testing

There's no self-serve "become an admin" button (correctly — that would be a
security hole). To test the admin or trainer views: register a normal
account, then in the Firebase Console → Firestore → `users/{your-uid}`,
manually change the `role` field to `"admin"` or `"trainer"` and reload.
