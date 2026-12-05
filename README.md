<div align="center">

  # Mahzil Sohail — Full-Stack Developer Portfolio & Admin CMS

  <p align="center">
    <strong>A full-stack interactive 3D developer portfolio built with Next.js 16, React 19, Three.js, Express.js, and SQLite, featuring a protected Admin CMS.</strong>
  </p>

  <p align="center">
    <a href="#key-features">Key Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#project-structure">Project Structure</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#featured-projects">Projects</a> •
    <a href="#api-documentation">API Docs</a> •
    <a href="#connect-with-me">Connect</a>
  </p>

</div>

---

## Overview

Welcome to the source code of **Mahzil Sohail's Personal Developer Portfolio & Admin CMS**. Built as a `client/` + `server/` monorepo, the application pairs an interactive 3D WebGL frontend with an Express.js REST API, embedded SQLite database, JWT cookie authentication, contact form notifications, and a full content management dashboard.

---

## Key Features

- **3D WebGL Experience:** Interactive Three.js background universe, 3D Hero Quantum Core, 3D tilt cards, and a 3D interactive Skills Galaxy.
- **Developer HUD Command Center (`Ctrl+K` / `⌘K`):** Quick keyboard navigation, theme switching (Dark / Light persisted in `localStorage`), audio SFX controls, and shortcuts to `/blog` and `/admin`.
- **Dynamic CMS-Backed Content:** Projects, skills, academic courses, experience, education, and blog posts are served from the Express + SQLite backend with loading and error states.
- **Dedicated Detail & Blog Pages:** Full project case studies (`/projects/[id]`), Markdown-supported engineering blog (`/blog`, `/blog/[slug]`), SEO metadata, Open Graph tags, `sitemap.xml`, `robots.txt`, and a custom 404 page.
- **Protected Admin Dashboard (`/admin`):** Owner-only login (`/admin/login`) with salted `scrypt` password hashing, HTTP-only JWT cookies, login rate limiting, image uploads, publish/unpublish toggles, recent activity logs, and a contact messages inbox.
- **Contact Form & Notifications:** Client and server-side validation, hidden honeypot spam protection, IP rate limiting, SQLite message storage, and Nodemailer email notifications.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend (`client/`)** | Next.js 16, React 19, Tailwind CSS v4, Three.js, Framer Motion, Lucide React |
| **Backend (`server/`)** | Node.js, Express.js, SQLite (`node:sqlite`), `jose` (JWT), `multer`, `nodemailer` |
| **Security & Auth** | Salted `crypto.scryptSync` hashing, HTTP-only cookies, IP rate limiting, honeypot anti-spam |
| **DevOps & Testing** | Docker & Docker Compose, Node built-in test runner (`node --test`), ESLint |

---

## Project Structure

```text
portfolio/
├── client/                     # Next.js Frontend
│   ├── public/                 # Certificates, images, resume PDF
│   ├── src/
│   │   ├── app/                # App Router pages (/, /projects/[id], /blog, /admin, sitemap, robots, 404)
│   │   ├── components/         # UI sections, 3D scenes, HUD, and AdminDashboard
│   │   ├── context/            # ThemeContext
│   │   ├── data/               # Fallback portfolio data
│   │   ├── lib/                # Web Audio SFX & helpers
│   │   └── services/           # Server-side API fetch helper
│   ├── Dockerfile
│   ├── next.config.mjs         # Rewrites /api/* and /uploads/* to backend
│   └── package.json
├── server/                     # Express.js Backend API
│   ├── src/
│   │   ├── db/                 # SQLite schema, migrations & seed data
│   │   ├── middleware/         # JWT auth & IP rate limiting
│   │   ├── routes/             # REST endpoints (auth, projects, skills, experience, education, blog, contact, messages, admin, upload)
│   │   ├── utils/              # Nodemailer email utility
│   │   └── index.js            # Express app entry point
│   ├── tests/                  # HTTP API integration tests
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── package.json                # Monorepo scripts
└── README.md
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) **v22.5+** (v24 recommended for built-in `node:sqlite`)
- npm

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/MahzilSohail/portfolio.git
cd portfolio

# Install backend & frontend dependencies
npm --prefix server install
npm --prefix client install
```

### 2. Configure Environment Variables

Copy `server/.env.example` to `server/.env` (or `server/.env.local`) and update your credentials:

```env
PORT=5000
CLIENT_URL=http://localhost:3000
DATABASE_PATH=./data/portfolio.db

ADMIN_EMAIL=mahzilsohail1@gmail.com
ADMIN_PASSWORD=your-strong-password
ADMIN_NAME=Mahzil Sohail
JWT_SECRET=replace-with-a-random-64-char-secret-string

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-email@gmail.com
CONTACT_NOTIFY_EMAIL=mahzilsohail1@gmail.com
```

### 3. Run Locally

```bash
# Start both Express backend (port 5000) and Next.js frontend (port 3000)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public portfolio, or [http://localhost:3000/admin](http://localhost:3000/admin) for the Admin CMS.

### 4. Run Tests & Production Build

```bash
# Run Express API integration tests
npm test

# Build the Next.js client
npm run build
```

### 5. Docker Deployment

```bash
docker compose up --build -d
```

---

## Featured Projects

| Project | Category | Tech Stack | Repository |
| :--- | :--- | :--- | :--- |
| **AttendQR** | Mobile App | Flutter, Firebase Auth, Cloud Firestore, GPS | [GitHub](https://github.com/MahzilSohail/student_attendance_qr_app_flutter) |
| **Protego Website** | Web Development | React.js, NestJS, PostgreSQL, TypeORM, Docker, JWT | [GitHub](https://github.com/MahzilSohail/Protego_Website) |
| **SmartHotel Management** | Mobile App | Flutter, MySQL, Provider, SRS Spec | [GitHub](https://github.com/MahzilSohail/hotel_management_system_app) |
| **MarketHub** | E-commerce | Node.js, Prisma ORM, PostgreSQL, Redis, BullMQ | [GitHub](https://github.com/MahzilSohail/MarketHub) |
| **Real-Time Collaborative Editor** | Real-Time Collaboration | React, TypeScript, Node.js, Express, Socket.IO, SQLite, Docker | [GitHub](https://github.com/MahzilSohail/Real-Time-Collaborative-Code-Whiteboard-Editor) |
| **Circle** | Social Networking | Full-Stack Web, Auth, Privacy Management | [GitHub](https://github.com/MahzilSohail/social-network-platform-Circle) |
| **Library System** | Systems | C++, Linked Lists, File I/O Streams, FIFO | [GitHub](https://github.com/MahzilSohail/library-management-system) |
| **Treasure Hunt AI** | AI / Game | Python, Uniform Cost Search (UCS), Matplotlib | [GitHub](https://github.com/MahzilSohail/Treasure-Hunt) |
| **Bubble Sort Visualizer** | Web & AI | HTML/CSS, JavaScript, K-Means Visuals, Canvas | [GitHub](https://github.com/MahzilSohail/Bubble-Sort) |

---

## API Documentation

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server health check |
| `POST` | `/api/auth/login` | Public (Rate-limited) | Owner login; sets HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clears admin session cookie |
| `GET` | `/api/auth/me` | Admin | Returns authenticated admin user |
| `GET` | `/api/projects` | Public / Admin (`?all=1`) | Lists published projects (filter by `category`, `tech`) |
| `POST` | `/api/projects` | Admin | Creates a new project |
| `GET` | `/api/projects/:id` | Public / Admin | Fetches a single project by ID |
| `PUT` | `/api/projects/:id` | Admin | Updates or publishes/unpublishes a project |
| `DELETE` | `/api/projects/:id` | Admin | Deletes a project |
| `GET` | `/api/skills` | Public / Admin (`?all=1`) | Lists skills grouped by category & academic courses |
| `POST` | `/api/skills` | Admin | Creates a skill or academic course |
| `PUT` | `/api/skills/:id` | Admin | Updates a skill |
| `DELETE` | `/api/skills/:id` | Admin | Deletes a skill or course (`?type=course`) |
| `GET` | `/api/experience` | Public / Admin (`?all=1`) | Lists work & internship experience entries |
| `POST` | `/api/experience` | Admin | Creates an experience entry |
| `PUT` | `/api/experience/:id` | Admin | Updates an experience entry |
| `DELETE` | `/api/experience/:id` | Admin | Deletes an experience entry |
| `GET` | `/api/education` | Public / Admin (`?all=1`) | Lists education timeline entries |
| `POST` | `/api/education` | Admin | Creates an education entry |
| `PUT` | `/api/education/:id` | Admin | Updates an education entry |
| `DELETE` | `/api/education/:id` | Admin | Deletes an education entry |
| `GET` | `/api/blog` | Public / Admin (`?all=1`) | Lists Markdown blog posts |
| `POST` | `/api/blog` | Admin | Publishes a new Markdown blog post |
| `GET` | `/api/blog/:slug` | Public / Admin | Fetches a blog post by slug |
| `PUT` | `/api/blog/:slug` | Admin | Updates a blog post |
| `DELETE` | `/api/blog/:slug` | Admin | Deletes a blog post |
| `POST` | `/api/contact` | Public (Rate-limited + Honeypot) | Validates, stores message in DB, and emails owner |
| `GET` | `/api/messages` | Admin | Lists all received contact messages |
| `PATCH` | `/api/messages/:id` | Admin | Marks a message read/unread |
| `DELETE` | `/api/messages/:id` | Admin | Deletes a contact message |
| `GET` | `/api/admin/overview` | Admin | Returns CMS counts and recent activity logs |
| `POST` | `/api/upload` | Admin | Uploads project images to `server/uploads/` |

---

## About the Developer

**Mahzil Sohail**  
*BS Software Engineering Student @ Superior University (CGPA 3.75/4.00)*  
*Full-Stack Software Engineer & Mobile Architect*

---

## Connect With Me

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MahzilSohail)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mahzilsohail/)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mahzilsohail1@gmail.com)
[![Phone](https://img.shields.io/badge/Phone-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](tel:+923238451415)

</div>
