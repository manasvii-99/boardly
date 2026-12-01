<div align="center">

# Boardly

**Boardly hai, ho jaigega!**  
An interactive exam-preparation PWA for **Class 10 & 12** board students — combining Previous Year Questions (PYQs), chapter-wise practice, topper solutions, answer-sheet evaluation, and 1:1 mentorship.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/PWA-Workbox-5A0FC8?logo=pwa&logoColor=white)](https://vite-pwa-org.netlify.app/)
[![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)

</div>

---

## Features

- **Year-Wise PYQs & Timed Attempts** — Practice past board papers with section navigation, question status tracking, and exam timers.
- **Chapter-Wise Practice** — Drill subject chapters, mark completed questions, and track progress.
- **Topper & Video Solutions** — Inspect written topper answers alongside embedded YouTube video walkthroughs.
- **Paper Evaluation Uploads** — Upload PDF answer sheets per subject and track evaluation status.
- **1:1 Mentorship & Slot Booking** — Browse subject-expert mentors and book available slots (with dedicated mentor slot-management views).
- **Try Before Signing Up (Demo Mode)** — Explore Class 10 & 12 sample PYQs and topper solutions without an account.
- **Subscriptions & Payments** — Integrated Razorpay checkout and subscription status management.
- **Installable PWA** — Offline precaching and auto-updating service worker powered by `vite-plugin-pwa` (Workbox).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **UI & Styling** | React 18, Tailwind CSS, Framer Motion, Lucide & React Icons |
| **Routing & State** | React Router v7, React Context (`AuthContext`), `ErrorBoundary` |
| **Networking & Security** | Axios (shared `http` client with auth/401 interceptors), DOMPurify, EmailJS |
| **Notifications & Payments** | Sonner toasts, Razorpay Checkout |
| **Build, PWA & Testing** | Vite 6, `vite-plugin-pwa`, ESLint 9, Vitest + React Testing Library |

---

## Getting Started

### 1. Clone & install
```bash
git clone https://github.com/manasvii-99/boardly.git
cd boardly
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Backend API base URL (defaults to `https://boardly-be.vercel.app`) |
| `VITE_RAZORPAY_KEY` | Razorpay public key for subscription checkout |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID for the contact form |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID for the contact form |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |

### 3. Run locally
```bash
npm run dev
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build production bundle and generate Workbox PWA assets |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run lint` | Run ESLint across the project |
| `npm test` | Run Vitest unit tests |

---

## Project Structure

```text
boardly/
├── public/                 # Static PWA icons, manifest.json, favicon, screenshots
├── src/
│   ├── assets/             # Subject & landing page SVGs/images
│   ├── components/         # Reusable UI, Landing, Navbar, Mentor, Payment & ErrorBoundary
│   ├── context/            # AuthContext (session & token management)
│   ├── data/               # Static JSON data (plans, subjects, perks, testimonials, menu)
│   ├── hooks/              # Custom hooks (useRazorpayPayment)
│   ├── pages/              # Route-level pages (lazy-loaded in App.jsx)
│   ├── shared/             # API config, Axios http client, Razorpay loader
│   └── test/               # Vitest setup and unit tests
├── .env.example
├── index.html
├── tailwind.config.js
└── vite.config.js
```
