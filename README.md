# Sai Mokshitha Monala — Personal Developer Portfolio

A high-end, professional, dark-themed, fully responsive personal developer portfolio website for **Sai Mokshitha Monala** — Computer Science Student, Frontend Developer, AI Enthusiast, and Open-Source Contributor.

Built with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS v4**, **Lucide Icons**, and **Framer Motion**.

---

## 🌟 Highlights & Features

- 💎 **Modern Dark Aesthetic**: Deep navy/slate tones (`#07090e`), electric blue & purple accents, subtle cyan highlights, glassmorphism cards, and smooth scroll ambient gradients.
- 🖼️ **Identity & Profile Framing**: Formatted avatar frame featuring her official photo with gradient glow border.
- 🎯 **Curated Data Architecture**: Data-driven structure (`src/data/`) combining verified details from **Resume + LinkedIn + GitHub**.
- 🛠️ **Skills & Badges**: Categorized competency chips across Programming, Web Dev, Databases, CS Core, Developer Tools, and Currently Learning (no artificial progress percentages).
- 💼 **Vertical Experience Timeline**: Includes verified virtual internships (**Infosys Springboard 7.0 Batch 1**), open-source contributions (**GSSoC 2026 AI/Agents Track**), and frontend development internships.
- 🚀 **Featured Case Study & Project Grid**: Dedicated case study card for **ArogyaMitra AI Healthcare Platform** plus filterable project cards with modal details drawers.
- 🏆 **Achievements & Education**: Non-exaggerated hackathon records (Buildathon Qualifier, National Hackathon) and academic track timeline (B.Tech CSE 8.7 CGPA, Intermediate 93%, SSC 97%).
- 📬 **Interactive Contact & Connect**: Direct email copy, prefilled mailto draft launcher, and quick profile CTAs for GitHub & LinkedIn.
- 📱 **100% Responsive & Accessible**: Mobile navigation drawer, semantic HTML5 structure, and SEO metadata.

---

## 🏗️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 6](https://vite.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

---

## 📁 Project Structure

```text
portfolio/
├── public/
│   └── favicon.svg           # Custom logo favicon
├── src/
│   ├── assets/
│   │   └── profile.png       # Official profile picture
│   ├── components/
│   │   ├── Footer.tsx        # Minimal footer with tagline & copyright
│   │   ├── Navbar.tsx        # Sticky glassmorphic navbar & mobile menu
│   │   └── ResumeModal.tsx   # Resume viewer & email request modal
│   ├── data/
│   │   ├── achievements.ts   # Verified hackathons & awards data
│   │   ├── certifications.ts # Verified certificates list
│   │   ├── education.ts      # B.Tech, Intermediate & SSC records
│   │   ├── experience.ts     # Infosys Springboard & GSSoC internship data
│   │   ├── personalInfo.ts   # Core bio, social handles & stats
│   │   ├── projects.ts       # ArogyaMitra, Smart Route, Campus Compass, etc.
│   │   └── skills.ts         # Technical skill categories & badges
│   ├── sections/
│   │   ├── About.tsx         # Bio narrative & quick stat cards
│   │   ├── AchievementsCertifications.tsx
│   │   ├── Contact.tsx       # Contact form, mailto launcher & email copy
│   │   ├── Education.tsx     # Academic timeline
│   │   ├── Experience.tsx    # Vertical experience timeline
│   │   ├── FeaturedProject.tsx # ArogyaMitra case study showcase
│   │   ├── GitHubLinkedInCTA.tsx
│   │   ├── Hero.tsx          # Main Hero section with photo frame
│   │   ├── Projects.tsx      # Filterable project grid with modal view
│   │   └── Skills.tsx        # Categorized skill badges
│   ├── App.tsx               # Main layout assembly
│   ├── index.css             # Tailwind imports & custom utilities
│   └── main.tsx              # React entry point
├── index.html                # SEO title, OpenGraph tags & viewport
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🛠️ Local Development & Setup

### Prerequisites

Ensure you have **Node.js** (v18+ recommended) installed.

### Installation

```bash
# Clone repository
git clone https://github.com/mokshithamonala/portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Start Vite development server
npm run dev
```

Open `http://localhost:5173` in your browser to preview.

---

## 📦 Build for Production

```bash
# Type check and build production bundle
npm run build

# Preview production build locally
npm run preview
```

Output files will be generated inside the `dist/` directory.

---

## 🚀 Deployment to GitHub Pages

1. Build the project using `npm run build`.
2. Deploy the `dist` folder to GitHub Pages using `gh-pages` or GitHub Actions workflow.

---

## 📄 License & Attribution

© 2026 Sai Mokshitha Monala. All rights reserved.
