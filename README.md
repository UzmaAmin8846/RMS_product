# RMS — Road Management System

A production-ready, full-stack **AI smart-traffic platform** for the Road Management System (RMS),
developed by the National Center of Artificial Intelligence (NCAI) and distributed by
Intelligent Systems Design (ISD).

- **Frontend:** React 18 + Vite + TypeScript + Tailwind CSS + React Router + Framer Motion + React Icons + Axios
- **Backend:** Node.js + Express + TypeScript + MongoDB (Mongoose) + JWT + Multer + Nodemailer
- **Deployment:** Vercel (frontend) · Render (backend) · MongoDB Atlas (database)

---

## ✨ Features

**Public site**
- Home with animated hero, feature highlights, system-architecture flow, dashboard showcase, and CTAs (Request Demo / Download Brochure)
- Solutions, Features, Pricing (with FAQ)
- Blog/News with search, category filter, and pagination + article pages
- Downloads with category filter + download tracking
- Contact form with client + server validation and email notifications

**Authentication & Admin**
- JWT auth (register/login), role-based access (admin/user), protected routes
- Admin dashboard: analytics overview, blogs CRUD, downloads CRUD (file upload), contact inbox, user management, and an **audit log** of every admin action

**Quality**
- TypeScript end-to-end, code-splitting & lazy routes, SEO (meta + Open Graph + JSON-LD), WCAG 2.1 (semantic HTML, ARIA, focus states, keyboard nav, skip-link, reduced-motion), original SVG visuals (no copyrighted assets)

---

## 🎨 Brand palette

| Token | Hex | Usage |
|-------|-----|-------|
| Navy Blue | `#0B1F3A` | Primary / dark surfaces |
| Soft Pink | `#F9A8D4` | Primary accent |
| Light Pink | `#FDF2F8` | Soft background tint |
| White | `#FFFFFF` | Surfaces |
| Gray | `#F8FAFC` | Muted surfaces |
| Dark Text | `#1E293B` | Body text |

---

## 📁 Structure

```
rms-platform/
├── backend/                 # Express + TypeScript REST API
│   ├── src/
│   │   ├── config/          # env + db connection
│   │   ├── models/          # User, Blog, Download, Contact, AuditLog
│   │   ├── middleware/      # auth, validate, error, rateLimit, upload(multer)
│   │   ├── controllers/     # auth, blog, download, contact, admin
│   │   ├── routes/          # route definitions
│   │   ├── services/        # email (nodemailer), audit
│   │   ├── validators/      # zod schemas
│   │   ├── utils/           # ApiError, asyncHandler, token, apiResponse
│   │   ├── app.ts           # express app
│   │   ├── server.ts        # entry point
│   │   └── seed.ts          # sample data seeder
│   ├── .env.example
│   └── render.yaml          # Render Blueprint
├── frontend/                # React + Vite + TS SPA
│   ├── src/
│   │   ├── api/             # axios client + typed services
│   │   ├── components/      # ui, layout, sections, visuals, admin
│   │   ├── context/         # AuthContext
│   │   ├── hooks/           # useAuth, useToast
│   │   ├── lib/             # content (brochure copy), format helpers
│   │   ├── pages/           # public + admin pages
│   │   ├── routes/          # router + guards
│   │   └── styles/          # tailwind layers
│   ├── .env.example
│   └── vercel.json
├── docs/
│   ├── DEPLOYMENT.md        # Vercel + Render + Atlas guide
│   └── API.md               # REST API reference
└── package.json             # monorepo convenience scripts
```

---

## 🚀 Quick start (local)

### Prerequisites
- Node.js ≥ 18
- A MongoDB connection (local `mongod`, or a free MongoDB Atlas cluster)

### 1. Install everything
```bash
git clone <your-repo-url> rms-platform
cd rms-platform
npm run install:all
```

### 2. Configure environment
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```
Edit `backend/.env` and set at least `MONGODB_URI` and `JWT_SECRET`.
(Leave SMTP blank in dev — emails are logged to the console instead of sent.)

### 3. Seed sample data
```bash
npm run seed
```
This creates:
- **Admin** — `admin@rms.local` / `Admin@12345`
- **User** — `user@rms.local` / `User@12345`
- 5 blog posts, 4 downloads, 3 contact messages

> Change the admin credentials via `SEED_ADMIN_*` in `backend/.env`.

### 4. Run both apps (two terminals)
```bash
npm run dev:backend     # → http://localhost:5000
npm run dev:frontend    # → http://localhost:5173
```
The Vite dev server proxies `/api` and `/uploads` to the backend, so no CORS setup is needed locally.

Visit **http://localhost:5173**, then sign in at `/login` and open `/admin`.

---

## 🛠️ Scripts

| Command | What it does |
|---------|--------------|
| `npm run install:all` | Install backend + frontend deps |
| `npm run dev:backend` | Start the API with hot reload (nodemon + ts-node) |
| `npm run dev:frontend` | Start the Vite dev server |
| `npm run build:backend` | Compile the API to `backend/dist` |
| `npm run build:frontend` | Type-check + build the SPA to `frontend/dist` |
| `npm run seed` | Seed MongoDB with sample data |

---

## 🌐 Deployment

See **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** for the full step-by-step guide to:
- MongoDB Atlas (database + connection string)
- Render (backend API, using `backend/render.yaml`)
- Vercel (frontend SPA, using `frontend/vercel.json`)

> **Note on file uploads:** Render's free tier has an ephemeral filesystem, so Multer
> disk uploads do not persist across restarts/deploys. For durable uploads attach a
> Render **Disk** (mounted at `backend/uploads`) or switch the upload middleware to a
> cloud bucket (S3/Cloudinary). The code isolates this in `src/middleware/upload.ts`.

---

## 📚 API

See **[docs/API.md](docs/API.md)** for the complete REST reference (auth, blogs, downloads, contacts, admin).

A health check is available at `GET /api/health`.

---

## 🖼️ Screenshots / mockups

> Add screenshots here after first deploy.

| Home | Admin dashboard |
|------|-----------------|
| _`docs/screenshots/home.png`_ | _`docs/screenshots/admin.png`_ |

---

## 📝 License

Proprietary — © Intelligent Systems Design (ISD). For demonstration and internal use.
