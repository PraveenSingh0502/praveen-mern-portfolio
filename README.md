# Praveen Singh — Full-Stack MERN Portfolio

A production-ready developer portfolio built with the **MERN stack** (MongoDB Atlas, Express.js, React.js + Vite, Node.js), **Tailwind CSS**, **Framer Motion**, **Cloudinary** image uploads, and a **JWT-protected Admin Dashboard**, pre-configured for single-service free-tier hosting on **Render**.

---

## Features

- **Modern Dark Glassmorphism UI:** Smooth Framer Motion animations, typing role effect, ambient gradients, mobile-first responsive layout, and clean typography (`Plus Jakarta Sans` + `JetBrains Mono`).
- **Dynamic Sections Backed by MongoDB Atlas:**
  - Hero section with typing animation, live stats, profile photo/initials, and dynamic resume PDF download.
  - About Me & core engineering highlights.
  - Categorized Technical Skills cards with Lucide icons (`Frontend`, `Backend`, `Databases & Caching`, `Cloud, DevOps & Tools`).
  - Featured Projects showcase with category filtering, stylized browser-card fallbacks, detail modal, and live/GitHub links.
  - Work Experience timeline (`SMT Labs`, `Leo Coders`, `Systematic Infotech`, `Varnet Solutions`).
  - Contact Form backed by MongoDB Atlas with validation, rate limiting, and instant toast notifications.
- **Protected Admin Dashboard (`/admin`):**
  - JWT authentication stored in an `HttpOnly`, `SameSite=Lax` cookie (with Bearer header support).
  - Overview dashboard with live counts and setup checklist.
  - Full CRUD for **Projects** with direct **Cloudinary** image uploads (Multer memory stream) and automatic cleanup on update/delete.
  - **Messages** inbox with All/Unread filters, read toggles, direct `mailto:` replies, and deletion.
  - **Profile & Resume** editor to update Resume PDF link, bio, typing roles, social links, Cloudinary profile photo, and admin password.
  - Full CRUD for **Experience** timeline entries and **Technical Skills**.
- **One-Command Seeding:** Idempotent `server/seed.js` script populates your admin user, profile, skills, work experience, and 5 featured live projects without duplicating records.
- **Single-Service Render Deployment:** Express serves the compiled React static build (`client/dist`) and routes SPA refreshes (`* -> index.html`) when `NODE_ENV=production`.

---

## Monorepo Structure

```text
Portfolio/
├── package.json              # Root scripts (install:all, build, start, seed)
├── render.yaml               # Render Blueprint configuration (free tier)
├── .env.example              # Environment variable template
├── server/
│   ├── server.js             # Express entry point + production static serving
│   ├── seed.js               # Idempotent MongoDB Atlas seed script
│   ├── config/
│   │   ├── db.js             # Mongoose connection
│   │   └── cloudinary.js     # Cloudinary upload_stream & destroy helpers
│   ├── data/seedData.js      # Pre-populated profile, skills, experience & 5 projects
│   ├── middleware/           # JWT auth guard, Multer image upload, error handler
│   ├── models/               # Admin, Profile, Project, Experience, Skill, Message
│   └── routes/               # auth, portfolio, projects, experiences, skills, messages, profile
└── client/
    ├── vite.config.js        # Vite config with /api dev proxy
    ├── tailwind.config.js    # Dark theme tokens & animations
    └── src/
        ├── api/api.js        # Axios client with credentials & error helper
        ├── context/AuthContext.jsx
        ├── pages/            # HomePage.jsx & AdminPage.jsx
        └── components/       # Public sections + admin dashboard modules
```

---

## 1. Local Setup

### Prerequisites
- Node.js `>= 18`
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account
- A free [Cloudinary](https://cloudinary.com/) account

### Step 1: Install Dependencies
```bash
npm run install:all
```

### Step 2: Configure Environment Variables
Copy `.env.example` to `.env` in the project root and fill in your credentials:
```bash
cp .env.example .env
```
*(On Windows PowerShell: `Copy-Item .env.example .env`)*

Required variables:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/praveen-portfolio?retryWrites=true&w=majority
JWT_SECRET=your_long_random_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
ADMIN_EMAIL=psinghpatel1997@gmail.com
ADMIN_PASSWORD=YourStrongPassword123!
```

### Step 3: Seed MongoDB Atlas
Populate your admin account, profile, skills, experience, and 5 featured live projects:
```bash
npm run seed
```
> Re-running `npm run seed` is safe and will not duplicate skills, experiences, or projects. To reset your admin password via the seed script, run `RESET_ADMIN=true npm run seed`.

### Step 4: Run in Development
Open two terminals:
```bash
# Terminal 1 — Backend API (http://localhost:5000)
npm run dev:server

# Terminal 2 — React Frontend (http://localhost:5173)
npm run dev:client
```

Visit:
- Portfolio: `http://localhost:5173`
- Admin Dashboard: `http://localhost:5173/admin`

---

## 2. Setting Up MongoDB Atlas (Free M0 Tier)

1. Sign up or log in at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new **M0 Free** cluster (choose a nearby region like Mumbai `ap-south-1` or Singapore `ap-southeast-1`).
3. Under **Database Access**, create a database user with a strong password and **Read and write to any database** permission.
4. Under **Network Access**, click **Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`) — required for Render free tier dynamic IPs.
5. Click **Connect** → **Drivers** → copy the connection string and replace `<password>` with your database user password. Add a database name before `?` (e.g., `/praveen-portfolio?retryWrites=true&w=majority`).
6. Set this string as `MONGO_URI` in `.env` and on Render.

---

## 3. Setting Up Cloudinary (Free Tier)

1. Sign up at [Cloudinary](https://cloudinary.com/).
2. Open your **Dashboard** and copy:
   - **Cloud Name** → `CLOUDINARY_CLOUD_NAME`
   - **API Key** → `CLOUDINARY_API_KEY`
   - **API Secret** → `CLOUDINARY_API_SECRET`
3. Paste those values into `.env` (and Render Environment Variables). All project thumbnails and profile photos are streamed directly to Cloudinary and deleted automatically when replaced or removed.

---

## 4. Deploying on Render (Free Tier — Single Web Service)

This repository runs both the **React frontend** and **Express backend** together on a single Render Web Service.

### Option A: Manual Setup
1. Push this repository to GitHub.
2. Go to [Render Dashboard](https://dashboard.render.com/) → **New +** → **Web Service**.
3. Connect your GitHub repository.
4. Configure the service:
   - **Runtime:** `Node`
   - **Branch:** `main`
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
5. Add these **Environment Variables** in Render:
   - `NODE_ENV` = `production`
   - `MONGO_URI` = your MongoDB Atlas URI
   - `JWT_SECRET` = a strong random secret (e.g., 64-character hex string)
   - `CLOUDINARY_CLOUD_NAME` = your Cloudinary cloud name
   - `CLOUDINARY_API_KEY` = your Cloudinary API key
   - `CLOUDINARY_API_SECRET` = your Cloudinary API secret
   - `ADMIN_EMAIL` = `psinghpatel1997@gmail.com`
   - `ADMIN_PASSWORD` = your strong admin password
6. Click **Create Web Service**.
7. Once deployed, seed your database once from your local machine (pointing `.env` at the same `MONGO_URI`) using `npm run seed`, or via the Render Shell if on a paid plan.
8. Verify:
   - Health check: `https://<your-app>.onrender.com/api/health`
   - Portfolio: `https://<your-app>.onrender.com/`
   - Admin Panel: `https://<your-app>.onrender.com/admin`

### Option B: Blueprint Deploy (`render.yaml`)
1. In Render, click **New +** → **Blueprint** and select this repository.
2. Fill in the prompted secrets (`MONGO_URI`, `CLOUDINARY_*`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`).
3. Render automatically builds and deploys the app with `healthCheckPath: /api/health`.

---

## 5. Security & Production Notes

- Admin routes are protected by `protect` middleware checking JWTs from HttpOnly cookies (or `Authorization: Bearer` headers).
- Passwords are salted and hashed with `bcryptjs` (12 salt rounds).
- Login (`/api/auth/login`) and Contact Form (`/api/messages`) endpoints include `express-rate-limit` protection.
- `helmet` sets secure HTTP headers with a CSP configured for Cloudinary images and Google Fonts.
- `app.set('trust proxy', 1)` ensures `secure` cookies and rate limiting work properly behind Render's TLS proxy.
