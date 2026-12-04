<div align="center">

<img src="https://img.shields.io/badge/WALRUS-v1.0-0ea5e9?style=for-the-badge&logo=shield&logoColor=white" alt="WALRUS"/>

# 🛡️ WALRUS
### Web Application for Learning, Reporting, and Understanding Security

**An AI-powered, gamified, multilingual cybersecurity education & threat-detection platform built for India**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-cyberawareness--iota.vercel.app-0ea5e9?style=flat-square)](https://cyberawareness-iota.vercel.app)
[![React](https://img.shields.io/badge/React-18.3-61dafb?style=flat-square&logo=react)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178c6?style=flat-square&logo=typescript)](https://typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=flat-square&logo=nodedotjs)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47a248?style=flat-square&logo=mongodb)](https://mongodb.com)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-ffca28?style=flat-square&logo=firebase)](https://firebase.google.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

[Features](#-features) · [Tech Stack](#-tech-stack) · [Installation](#-installation) · [API Docs](#-api-reference) · [Deployment](#-deployment) · [Contributing](#-contributing)

</div>

---

## 📌 Overview

WALRUS is a full-stack cybersecurity platform designed to address India's rapidly growing digital fraud crisis:

> 📊 **60%** increase in cybercrime cases (2023) · **₹10,319 crore** lost to digital fraud (2022) · **70%** of Indians have been scammed

The platform tackles this through three pillars:

| Pillar | What it does |
|---|---|
| 🤖 **AI Protection** | Real-time scam detection across text, URLs, emails, and images |
| 🎮 **Gamified Learning** | Interactive cybersecurity modules with quizzes, streaks, and leaderboards |
| 🌐 **Community** | Scam reporting, shared experiences, and moderated discussion forums |

Fully localized in **English**, **Hindi (हिंदी)**, and **Kannada (ಕನ್ನಡ)** — making digital safety accessible to every Indian.

---

## ✨ Features

### 🔍 AI-Powered Scam Analyzer
- Analyzes **text, URLs, emails, and phone numbers** in real-time
- Supports **image OCR** — upload a screenshot, extract text, detect threats
- **Hugging Face AI** integration (BART models) with pattern-based fallback
- Returns a **threat score (0–10)** with detailed reasoning
- Anonymous usage — no account required for basic checks

### 🎮 Gamified Learning System
- **5 comprehensive modules** covering phishing, malware, social engineering, and more
- Progressive difficulty: beginner → advanced
- Points, levels, streaks, achievements, and leaderboards
- Immediate quiz feedback to reinforce learning

### ⏰ Time Machine — Interactive Scenarios
- Explore cybersecurity threats across **3 eras: 2015, 2025, and 2035**
- Decision-based storylines that teach consequences
- Case studies and prevention guides for each era
- Immersive UI with time-travel animations

### 👥 Community & Reporting
- Submit detailed scam reports with **PDF export**
- Discussion forums with topics, comments, and moderation
- Admin panel: user management, analytics, content moderation
- Status tracking for filed reports

### 🌐 Multilingual Support
- **870+ translation keys** per language
- Real-time language switching (no page reload)
- Persistent preference stored in `localStorage`
- Culturally adapted translations for Indian context

---

## 🚀 Tech Stack

<details>
<summary><strong>Frontend</strong></summary>

| Technology | Version | Purpose |
|---|---|---|
| React | 18.3 | UI framework |
| TypeScript | 5.5 | Type safety |
| Vite | 5.4 | Build tooling |
| Tailwind CSS | 3.4 | Styling |
| React Router DOM | 7.9 | Routing |
| react-i18next | — | Internationalization |
| Recharts | 3.2 | Analytics charts |
| GSAP | 3.13 | Animations |
| Rive | — | Interactive animations |
| Lucide React | — | Icons |

</details>

<details>
<summary><strong>Backend</strong></summary>

| Technology | Version | Purpose |
|---|---|---|
| Node.js | v18+ | Runtime |
| Express.js | 5.x | HTTP server |
| MongoDB + Mongoose | 8.x | Database |
| Firebase Admin SDK | — | Auth verification |
| Helmet.js | — | Security headers |
| Multer | — | File uploads |
| Tesseract.js | — | OCR processing |
| Puppeteer | — | URL scraping |
| jsPDF | — | PDF generation |

</details>

<details>
<summary><strong>AI & External Services</strong></summary>

| Service | Use |
|---|---|
| Hugging Face API (`facebook/bart-large-mnli`) | Text & URL classification |
| Hugging Face API (`facebook/bart-large-cnn`) | Summary generation |
| Google Safe Browsing API *(optional)* | URL threat intelligence |
| Gemini API *(optional)* | Advanced summaries |
| Firebase Authentication | User auth (frontend) |
| Cloudflare URL Scanner | URL intelligence |

</details>

---

## 📁 Project Structure

```
cyberawareness/
├── src/                        # React + TypeScript frontend
│   ├── admin/                  # Admin panel components
│   ├── components/
│   │   └── timeMachine/        # Time Machine feature
│   ├── contexts/               # Auth & Theme contexts
│   ├── i18n/locales/           # en.json, hi.json, kn.json
│   ├── pages/                  # Page-level components
│   ├── routes/                 # React Router config
│   ├── services/               # API service layer
│   └── utils/                  # Helper functions
│
├── server/                     # Express.js backend
│   ├── config/                 # Validation rules, DB config
│   ├── middleware/             # Security middleware stack
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # 70+ REST API endpoints
│   ├── services/               # Business logic (AI analyzer, etc.)
│   └── test/                   # Backend test suites
│
├── api/                        # Vercel serverless functions
├── public/                     # Static assets
├── md/                         # Additional documentation
│
├── .env.example                # Environment variable template
├── vercel.json                 # Vercel deployment config
├── render.yaml                 # Render deployment config
├── firestore.rules             # Firestore security rules
├── start_server.py             # Python dev server manager
└── package.json
```

---

## 📦 Installation

### Prerequisites

- **Node.js** v18+
- **npm** or **yarn**
- **MongoDB** (local or [Atlas](https://cloud.mongodb.com))
- **Firebase project** with Authentication enabled
- **Hugging Face API key** ([get one here](https://huggingface.co/settings/tokens))
- **Python 3** *(optional, for the dev server manager)*

---

### Step 1 — Clone

```bash
git clone https://github.com/NITHINKR06/cyberawareness.git
cd cyberawareness
```

### Step 2 — Install Dependencies

```bash
npm run install:all   # Installs frontend + backend dependencies

# Or separately:
npm install           # Frontend
cd server && npm install  # Backend
```

### Step 3 — Configure Environment

```bash
cp .env.example .env
```

Open `.env` and fill in the following:

```env
# ── Database ─────────────────────────────────────────────
MONGODB_URI=mongodb://localhost:27017/walrus_db
MONGODB_DBNAME=walrus_db

# ── Security ─────────────────────────────────────────────
JWT_SECRET=your-super-secret-jwt-key
SESSION_SECRET=your-session-secret-key

# ── Server ───────────────────────────────────────────────
PORT=5000
NODE_ENV=development

# ── Firebase (Frontend) ───────────────────────────────────
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

# ── Firebase Admin (Backend) ──────────────────────────────
FIREBASE_ADMIN_PROJECT_ID=
FIREBASE_ADMIN_CLIENT_EMAIL=
FIREBASE_ADMIN_PRIVATE_KEY=   # Include -----BEGIN/END PRIVATE KEY-----

# ── AI Analysis ───────────────────────────────────────────
HUGGINGFACE_API_KEY=

# Optional: Override default AI models
HUGGINGFACE_TEXT_MODEL=facebook/bart-large-mnli
HUGGINGFACE_URL_MODEL=facebook/bart-large-mnli
HUGGINGFACE_SUMMARY_MODEL=facebook/bart-large-cnn

# Optional: Additional AI enhancements
GOOGLE_SAFE_BROWSING_API_KEY=
GEMINI_API_KEY=
```

### Step 4 — Firebase Setup

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable **Authentication** → Email/Password provider
3. Create a **Firestore** database
4. Copy your web app config → `.env` (`VITE_FIREBASE_*`)
5. Go to **Project Settings → Service Accounts** → Generate new private key
6. Extract values into `FIREBASE_ADMIN_*` env vars
7. Deploy Firestore rules: `firebase deploy --only firestore:rules`

### Step 5 — Run

```bash
# Development (frontend + backend together)
npm run dev:all

# Or separately:
npm run dev          # Frontend  → http://localhost:5173
npm run server:dev   # Backend   → http://localhost:5000

# Using the Python server manager (recommended)
python start_server.py           # Start both
python start_server.py status    # Check status
python start_server.py stop all  # Stop both
```

> The Python manager handles port conflict detection, concurrent output, and graceful shutdown on `Ctrl+C`.

---

## 📖 Usage

### User Roles

| Role | Access |
|---|---|
| **Anonymous** | Scam Analyzer (text only), public community posts, Time Machine |
| **Registered** | Full Analyzer, learning modules with progress, reports, community, leaderboard, sandbox |
| **Admin** | All of the above + user management, content moderation, analytics dashboard |

### Core Workflows

```
Scam Check:   Input text / URL / image  →  AI analysis  →  Threat score + recommendations
Learning:     Select module  →  Study content  →  Take quiz  →  Earn points & achievements
Reporting:    Fill report form  →  Submit  →  Export PDF  →  Track status
Time Machine: Choose era  →  Interactive storyline  →  Decision-based learning
```

---

## 📚 API Reference

All API endpoints are prefixed with `/api`. Endpoints marked 🔒 require a valid Firebase token in the `Authorization: Bearer <token>` header. Endpoints marked 👑 require admin role.

<details>
<summary><strong>Auth</strong></summary>

```
GET  /api/auth/test          Health check
GET  /api/auth/profile  🔒   Get user profile
PUT  /api/auth/profile  🔒   Update user profile
```
> `POST /register` and `POST /login` are deprecated — use Firebase Auth directly.

</details>

<details>
<summary><strong>Scam Analyzer</strong></summary>

```
POST /api/analyzer/analyze         Analyze content (text: public · URL: 🔒)
GET  /api/analyzer/history    🔒   Get analysis history
GET  /api/analyzer/session/:id 🔒  Get specific session
GET  /api/analyzer/configuration   Get analyzer config
```

</details>

<details>
<summary><strong>Community</strong></summary>

```
GET    /api/community/posts          List posts (paginated)
POST   /api/community/posts     🔒   Create post
GET    /api/community/posts/:id      Get post
PUT    /api/community/posts/:id 🔒   Update post
DELETE /api/community/posts/:id 🔒   Delete post
GET    /api/community/comments/:id   Get comments
POST   /api/community/comments  🔒   Add comment
GET    /api/community/topics         List topics
POST   /api/community/topics   👑    Create topic
```

</details>

<details>
<summary><strong>Reports</strong></summary>

```
POST   /api/reports          🔒  Submit report
GET    /api/reports          🔒  List user reports
GET    /api/reports/:id      🔒  Get report
PUT    /api/reports/:id      🔒  Update report
DELETE /api/reports/:id      🔒  Delete report
GET    /api/reports/export/:id 🔒 Export as PDF
```

</details>

<details>
<summary><strong>Time Machine Scenarios</strong></summary>

```
GET  /api/scenarios              All scenarios
GET  /api/scenarios/:era         By era (2015 | 2025 | 2035)
GET  /api/scenarios/id/:id       Single scenario
```

</details>

<details>
<summary><strong>OCR</strong></summary>

```
POST /api/ocr/analyze   Extract text from image (PNG, JPG, JPEG)
```

</details>

<details>
<summary><strong>Admin</strong> 👑</summary>

```
GET    /api/admin/stats                System statistics
GET    /api/admin/analytics            Detailed analytics
GET    /api/admin/users                List users
PUT    /api/admin/users/:id            Update user
POST   /api/admin/users/:id/ban        Ban/unban user
DELETE /api/admin/users/:id            Delete user
GET    /api/admin/posts                All posts
PUT    /api/admin/posts/:id            Moderate post
DELETE /api/admin/posts/:id            Delete post
GET    /api/admin/reports              All reports
PUT    /api/admin/reports/:id          Update report status
GET    /api/admin/scams                Scam database
POST   /api/admin/scams                Add scam entry
PUT    /api/admin/scams/:id            Update entry
DELETE /api/admin/scams/:id            Delete entry
```

</details>

---

## 🚀 Deployment

### Vercel *(Recommended)*

```bash
npm i -g vercel
vercel          # Preview deploy
vercel --prod   # Production deploy
```

- Frontend is a static Vite build
- Backend runs as a serverless catch-all (`api/[...path].js`)
- Set all environment variables in the Vercel dashboard
- See [`vercel.json`](vercel.json) for routing and header config

### Render

```bash
# Set these in the Render dashboard:
# MONGODB_URI, FIREBASE_ADMIN_*, HUGGINGFACE_API_KEY, JWT_SECRET, SESSION_SECRET
```

- Set `FRONTEND_URL` on the backend to the public frontend origin, such as `https://your-frontend.onrender.com`, with no trailing slash.
- Set `VITE_API_URL` on the static site to the public backend API base, such as `https://your-backend.onrender.com/api`, with no trailing slash. Rebuild the static site after changing this value.
- For an existing Blueprint, update both values on the corresponding services in the Render dashboard.
- Verify the backend at `/api/health`, then open the deployed frontend and check that its API requests use the public backend URL.

### Firebase authentication rollout

- Set the backend's `FIREBASE_PROJECT_ID` to the same project ID as the frontend's `VITE_FIREBASE_PROJECT_ID`. In that project, enable email/password sign-in and configure the hosted frontend domain.
- Assign the `role` custom claim to approved administrators through a trusted Firebase Admin environment. Express recognizes `moderator`, `admin`, and `superadmin`. The full admin panel requires `admin` or `superadmin`. Existing admins should sign in again to obtain refreshed claims.
- Deploy the checked-in Firestore rules to the same Firebase project. Test regular and administrator accounts in staging before deploying the backend and frontend together.
- Verify `/api/auth/verify` with a real signed-in session, then check profile, community writes, report history and admin access. Keep API provider secrets in the backend environment.

### Manual / PM2

```bash
npm run build              # Build frontend
npm install -g pm2
pm2 start server/server.js --name walrus
pm2 save && pm2 startup
```

---

## 🧪 Testing

```bash
npm run test:all              # Run all test suites
npm run test:validation       # Input validation tests
npm run test:security         # Security middleware tests
npm run test:validation:debug # Print validation diagnostics
```

**Coverage areas:** input sanitization · XSS/CSRF/NoSQL injection · API security · auth & authorization

---

## 🛡️ Security Architecture

| Layer | Mechanism |
|---|---|
| Authentication | Firebase Auth (frontend) + Firebase Admin SDK (backend) |
| Authorization | Role-based access control (user / admin) |
| Input Validation | Server-side validation + sanitization |
| XSS Protection | `isomorphic-dompurify` |
| CSRF Protection | Custom CSRF token middleware |
| NoSQL Injection | Custom MongoDB query sanitizer |
| Rate Limiting | `express-rate-limit` per endpoint |
| Security Headers | `helmet.js` with Content Security Policy |
| Password Hashing | `bcrypt` with salt rounds |
| Sessions | `express-session` with secure cookie config |

---

## 🔧 Troubleshooting

<details>
<summary><strong>MongoDB won't connect</strong></summary>

```bash
sudo systemctl status mongod   # Check status
sudo systemctl start mongod    # Start if stopped
```

Verify `MONGODB_URI` in `.env` is correct. For Atlas, ensure your IP is whitelisted.

</details>

<details>
<summary><strong>Firebase auth errors</strong></summary>

- Double-check all `VITE_FIREBASE_*` values match your Firebase project
- Ensure Email/Password auth provider is enabled
- Verify `FIREBASE_ADMIN_PRIVATE_KEY` includes the full `-----BEGIN/END PRIVATE KEY-----` delimiters
- Check Firestore security rules match `firestore.rules`

</details>

<details>
<summary><strong>Port already in use</strong></summary>

```bash
kill -9 $(lsof -ti:5000)   # Kill backend port
kill -9 $(lsof -ti:5173)   # Kill frontend port
```

</details>

<details>
<summary><strong>Build errors / dependency issues</strong></summary>

```bash
rm -rf node_modules package-lock.json
npm install
npm run typecheck   # Check TypeScript errors
```

</details>

---

## 🤝 Contributing

Contributions are welcome from educators, security researchers, designers, and full-stack engineers.

```bash
# 1. Fork and clone
git clone https://github.com/YOUR_USERNAME/cyberawareness.git

# 2. Create a branch
git checkout -b feature/your-feature-name

# 3. Make changes and test
npm run test:all

# 4. Commit and push
git commit -m "feat: describe your change"
git push origin feature/your-feature-name

# 5. Open a Pull Request
```

**Code standards:** TypeScript throughout · ESLint config enforced · tests required for new features · update docs when changing behavior · never commit real secrets

**Safe exploration areas:**
- `src/` — React/Vite frontend (Time Machine, learning modules, i18n)
- `server/` — Express services (scam analysis, reporting, admin)
- `api/` — Vercel-ready serverless endpoints

---

## 📄 Additional Documentation

| File | Description |
|---|---|
| [`md/DEPLOYMENT_README.md`](md/DEPLOYMENT_README.md) | Multi-platform deployment guide (Vercel, Render, Heroku, AWS) |
| [`md/RENDER_DEPLOYMENT.md`](md/RENDER_DEPLOYMENT.md) | Step-by-step Render.com guide |
| [`md/LOCALAZY_SETUP.md`](md/LOCALAZY_SETUP.md) | Translation management with Localazy |

---

## 📜 License

Distributed under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

Built on the shoulders of great open-source work — React, Express.js, MongoDB, Firebase, Tailwind CSS, Hugging Face, Tesseract.js, and Lucide Icons.

---

<div align="center">

**Built with ❤️ for a safer digital India**

*WALRUS — Empowering citizens with cybersecurity knowledge and protection*

[⬆ Back to top](#️-walrus)

</div>
