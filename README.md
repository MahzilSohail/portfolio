<div align="center">

  #  Mahzil Sohail — Interactive 3D Developer Portfolio

  <p align="center">
    <strong>A next-generation, high-performance portfolio engineered with Next.js 16, Three.js, React 19, and Tailwind CSS.</strong>
  </p>

  <p align="center">
    <a href="#-key-features">Key Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-project-structure">Project Structure</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-featured-projects">Projects</a> •
    <a href="#-connect-with-me">Connect</a>
  </p>

</div>

---

##  Overview

Welcome to the source code of **Mahzil Sohail's Personal Developer Portfolio**. This website is engineered to showcase full-stack systems, mobile applications (Flutter), algorithmic foundations, and creative 3D web experiences.

Built with a **Cyberpunk / Glassmorphic dark aesthetic**, the portfolio combines **Three.js WebGL graphics**, a **Developer HUD Command Center (`Ctrl+K`)**, an interactive **custom SFX audio engine**, and smooth **Framer Motion animations** for a high-impact experience.

---

##  Key Features

- **3D Quantum Core & WebGL Universe:** Interactive Three.js spatial scenes, glowing particle galaxies, and clickable 3D network nodes.
- **Developer HUD Command Palette (`Ctrl+K` / `⌘K`):** Global terminal command center for instant section navigation, sound controls, and system actions.
- **Cyber Audio Engine:** Interactive web audio sound effects on user interaction (clicks, hover, warp transitions) with an instant toggle switch.
- **3D Parallax Tilt Cards:** Physics-based mouse tracking and gyroscope tilt effects on stats, pillars, and project cards.
- **Magnetic Interactive Cursor:** Custom trailing fluid cursor with interactive states for buttons and links.
- **Comprehensive Projects Hub:** Filterable showcase featuring live repos, architectural breakdowns, tech tags, and outcome metrics for mobile, web, and AI systems.
- **Interactive Skills Matrix:** Detailed breakdown of programming languages, frameworks, databases, and engineering tools with animated proficiency indicators and a 3D Galaxy view.
- **Experience & Certifications:** Interactive career milestones from **Progree**, **Oasis Infobyte**, and **CodeAlpha** with downloadable certificates and verified deliverables.
- **Interactive Contact Module:** Integrated direct communication channel with quick-copy actions, phone/email links, and social beacons.
- **Fully Responsive & SEO Optimized:** Fluid responsiveness across mobile, tablet, and ultra-wide displays with Next.js App Router metadata.

---

##  Tech Stack

<div align="center">

| Domain | Technologies & Libraries |
| :--- | :--- |
| **Framework & Core** | ![Next.js](https://img.shields.io/badge/Next.js_16-black?style=flat-square&logo=next.js) ![React](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61DAFB) ![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black) |
| **3D & Visual Effects** | ![Three.js](https://img.shields.io/badge/Three.js-black?style=flat-square&logo=three.js&logoColor=white) ![Canvas Confetti](https://img.shields.io/badge/Canvas_Confetti-FF69B4?style=flat-square) |
| **Styling & Design** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white) ![PostCSS](https://img.shields.io/badge/PostCSS-DD3A0A?style=flat-square&logo=postcss&logoColor=white) ![CSS Glassmorphism](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=flat-square&logo=css3) |
| **Animations & Icons** | ![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white) ![Lucide React](https://img.shields.io/badge/Lucide_Icons-F05032?style=flat-square) ![React Icons](https://img.shields.io/badge/React_Icons-e91e63?style=flat-square) |
| **Fonts & Typography** | Google Fonts: **Plus Jakarta Sans** & **Inter** |
| **Audio Engine** | Web Audio API / Custom Synthesized Sound Engine |

</div>

---

##  Project Structure

```bash
portfolio/
├── public/
│   ├── certificates/     # Internship certificates & awards
│   ├── images/           # Profile images & branding assets
│   ├── resume/           # Resume PDF documents
│   └── favicon.ico       # Website favicon
├── src/
│   ├── app/
│   │   ├── globals.css   # Core CSS design tokens, cyber themes, animations
│   │   ├── layout.js     # Root layout with fonts & SEO metadata
│   │   └── page.js       # Main application page orchestrator
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── Card3D.jsx          # Mouse parallax tilt component
│   │   │   ├── Hero3DCanvas.jsx    # Hero section 3D interactive core
│   │   │   ├── Scene3D.jsx         # Global background 3D particle universe
│   │   │   └── Skills3DGalaxy.jsx  # Interactive 3D skill galaxy viewer
│   │   ├── hud/
│   │   │   ├── CommandCenter.jsx   # Ctrl+K HUD terminal dialog
│   │   │   └── CustomCursor.jsx    # Magnetic interactive cursor
│   │   ├── icons/
│   │   │   └── BrandIcons.jsx      # Custom SVG brand icons (GitHub, LinkedIn, etc.)
│   │   ├── About.jsx               # Engineering pillars, CGPA stats & bio
│   │   ├── Achievements.jsx        # Badges, milestones & key achievements
│   │   ├── Contact.jsx             # Contact form & social access links
│   │   ├── Education.jsx           # Academic timeline (Superior University)
│   │   ├── Experience.jsx          # Virtual internships & work history
│   │   ├── Footer.jsx              # Footer with copyright, HUD button & credits
│   │   ├── Hero.jsx                # Hero headline, typing effect, 3D toggle & CTA
│   │   ├── Navbar.jsx              # Glassmorphic header with navigation & audio toggle
│   │   ├── Projects.jsx            # Dynamic filterable project cards & modal preview
│   │   ├── Skills.jsx              # Categorized technical competencies
│   │   └── Testimonials.jsx        # Recommendations & peer feedback
│   ├── data/
│   │   ├── experience.js           # Career roles and deliverables
│   │   ├── projects.js             # Detailed project specs and links
│   │   └── skills.js               # Skill list, percentages, and course data
│   └── lib/
│       └── cyberAudio.js           # Web Audio API sound effect manager
├── package.json
├── next.config.mjs
├── postcss.config.mjs
└── README.md
```

---

##  Getting Started

Follow these steps to run the portfolio locally on your machine.

### 1. Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (Version **18.17** or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/) or [pnpm](https://pnpm.io/)

### 2. Clone the Repository

```bash
git clone https://github.com/MahzilSohail/portfolio.git
cd portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

---

##  Available Scripts

In the project directory, you can run:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the Next.js development server with Hot Module Replacement on `localhost:3000`. |
| `npm run build` | Builds the optimized production application for deployment. |
| `npm run start` | Starts the production server after running `npm run build`. |
| `npm run lint` | Runs ESLint to identify code quality issues and warnings. |
| `npm test` | Runs automated unit & database/auth/CRUD tests (`node --test`). |

---

## Admin CMS & API Documentation

This portfolio includes a full-stack backend API, embedded SQLite database (`node:sqlite`), JWT cookie authentication, rate limiting, and a protected Admin CMS at `/admin` (login at `/admin/login`).

### Environment Variables

Copy `.env.example` to `.env.local` and configure:

- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — Owner credentials seeded on first boot
- `JWT_SECRET` — Secret key for signing HTTP-only JWT cookies
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_NOTIFY_EMAIL` — SMTP settings for contact form email notifications
- `NEXT_PUBLIC_SITE_URL` — Public URL for Open Graph, `sitemap.xml`, and `robots.txt`

### REST API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Public (Rate-limited) | Owner login; sets HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clears admin session cookie |
| `GET` | `/api/auth/me` | Admin | Returns authenticated admin user |
| `GET` | `/api/projects` | Public / Admin (`?all=1`) | Lists published projects (filter by `category`, `tech`) |
| `POST` | `/api/projects` | Admin | Creates a new project |
| `GET` | `/api/projects/[id]` | Public / Admin | Fetches a single project by ID |
| `PUT` | `/api/projects/[id]` | Admin | Updates or publishes/unpublishes a project |
| `DELETE` | `/api/projects/[id]` | Admin | Deletes a project |
| `GET` | `/api/skills` | Public / Admin (`?all=1`) | Lists skills grouped by category & academic courses |
| `POST` | `/api/skills` | Admin | Creates a skill or academic course |
| `PUT` | `/api/skills/[id]` | Admin | Updates a skill |
| `DELETE` | `/api/skills/[id]` | Admin | Deletes a skill or course (`?type=course`) |
| `GET` | `/api/experience` | Public / Admin (`?all=1`) | Lists work & internship experience entries |
| `POST` | `/api/experience` | Admin | Creates an experience entry |
| `PUT` | `/api/experience/[id]` | Admin | Updates an experience entry |
| `DELETE` | `/api/experience/[id]` | Admin | Deletes an experience entry |
| `GET` | `/api/education` | Public / Admin (`?all=1`) | Lists education timeline entries |
| `POST` | `/api/education` | Admin | Creates an education entry |
| `PUT` | `/api/education/[id]` | Admin | Updates an education entry |
| `DELETE` | `/api/education/[id]` | Admin | Deletes an education entry |
| `GET` | `/api/blog` | Public / Admin (`?all=1`) | Lists Markdown blog posts |
| `POST` | `/api/blog` | Admin | Publishes a new Markdown blog post |
| `GET` | `/api/blog/[slug]` | Public / Admin | Fetches a blog post by slug |
| `PUT` | `/api/blog/[slug]` | Admin | Updates a blog post |
| `DELETE` | `/api/blog/[slug]` | Admin | Deletes a blog post |
| `POST` | `/api/contact` | Public (Rate-limited + Honeypot) | Validates, stores message in DB, and emails owner |
| `GET` | `/api/messages` | Admin | Lists all received contact messages |
| `PATCH` | `/api/messages/[id]` | Admin | Marks a message read/unread |
| `DELETE` | `/api/messages/[id]` | Admin | Deletes a contact message |
| `GET` | `/api/admin/overview` | Admin | Returns CMS counts and recent activity logs |
| `POST` | `/api/upload` | Admin | Uploads project images to `public/uploads/` |

### Docker Deployment

```bash
docker compose up --build -d
```

---

##  Featured Projects

A quick overview of key projects showcased in this portfolio:

| Project | Tech Stack | Description | Links |
| :--- | :--- | :--- | :--- |
| **AttendQR** | Flutter, Firebase, GPS Geolocation, Firestore | Real-time QR attendance tracking system with GPS geofencing and automated CSV reporting. | [Repo](https://github.com/MahzilSohail/student_attendance_qr_app_flutter) |
| **Protego Security** | React.js, NestJS, PostgreSQL, TypeORM, JWT | Full-stack corporate security management platform with role-based access control and encrypted auditing. | [Repo](https://github.com/MahzilSohail/Protego_Website) |
| **SmartHotel Management** | Flutter, MySQL, Provider, SRS Spec | Enterprise mobile booking platform with room scheduling, billing calculators, and complete SRS docs. | [Repo](https://github.com/MahzilSohail/hotel_management_system_app) |
| **Library Management System** | C++, Doubly Linked Lists, File Streams, FIFO | High-performance C++ systems application with custom memory allocation and persistent stream storage. | [GitHub](https://github.com/MahzilSohail) |
| **Treasure Hunt AI** | Python, Uniform Cost Search (UCS), Matplotlib | AI pathfinding visualization navigating dynamic obstacle grids using heuristic cost evaluations. | [Repo](https://github.com/MahzilSohail/Treasure-Hunt) |
| **Bubble Sort Visualizer** | JavaScript, HTML5 Canvas, K-Means Clustering | Gamified sorting visualizer illustrating algorithm swaps grouped by K-Means clustering rules. | [Repo](https://github.com/MahzilSohail/Bubble-Sort) |

---

## 👤 About the Developer

**Mahzil Sohail**  
*BS Software Engineering Student @ Superior University (CGPA 3.75/4.00)*  
*Full-Stack Software Engineer & Mobile Architect*

-  Passionate about building robust backend APIs, fluid cross-platform mobile apps, and 3D web experiences.
-  Seeking opportunities to contribute to impactful, modern software systems.

---

##  Connect With Me

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MahzilSohail)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mahzilsohail/)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mahzilsohail1@gmail.com)
[![Phone](https://img.shields.io/badge/Phone-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](tel:+923238451415)

</div>

---

##  License

This project is open-source and available under the [MIT License](LICENSE).

<div align="center">
  <sub>Crafted with 💙 and ⚡ by <a href="https://github.com/MahzilSohail">Mahzil Sohail</a></sub>
</div>
