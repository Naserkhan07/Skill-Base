<div align="center">

<img src="./public/skillbase-logo-dark.png" alt="SkillBase Logo" width="260" />

### Practice-First Interactive Learning Platform for Curious Builders

**Master 60+ programming languages, frameworks, data systems, and engineering tracks — right in your browser.**

<p>
  <a href="https://skillbase.dev/">
    <img src="https://img.shields.io/badge/Live_Demo-skillbase.dev-10B981?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://vercel.com/new/clone?repository-url=https://github.com/Naserkhan07/Skill-Base">
    <img src="https://img.shields.io/badge/Deploy_to_Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Deploy to Vercel" />
  </a>
</p>

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.186-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)

</div>

---

## Live Demo

<div align="center">

<img src="./docs/skillbase-demo.gif" alt="SkillBase Live Interactive Walkthrough" width="100%" />

*Live walkthrough: 3D Glass Hero → 60+ Course Catalog → Interactive Code Playground → Guided Pathways → Python Lesson → Arena Leaderboard*

</div>

- **Production Site:** [skillbase.dev](https://skillbase.dev/)
- **One-Click Deploy:** [Deploy your own instance on Vercel](https://vercel.com/new/clone?repository-url=https://github.com/Naserkhan07/Skill-Base)

---

## Overview

**SkillBase** is a modern, practice-first coding and computer science learning platform built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Instead of passive reading, every topic pairs concise explanations with live in-browser code execution, friendly diagnostic feedback, interactive quizzes, and hands-on mini-projects.

---

## Architecture

```mermaid
flowchart LR
    U["Learner"] --> R["App Router (src/App.tsx)"]
    R --> P["InteractiveCodePlayground"]
    R --> Q["TopicQuiz & TopicProject"]
    R --> A["Profile & Arena Leaderboard"]
    P --> E["Execution Engine (executionEngine.ts)"]
    E --> DOM["HTML / CSS / XML Sandbox"]
    E --> JS["JS / TS / Python / Bash Runner"]
    E --> SQL["In-Browser SQL Tables"]
    E --> CMP["C / C++ / Java / Go / Rust Diagnostics"]
    E --> T["TeacherExplainer Feedback"]
```

---

## Key Features

### 1. Client-Side Multi-Language Execution Engine
Run, experiment, and debug directly inside the browser via [`src/utils/executionEngine.ts`](src/utils/executionEngine.ts) and [`ExecutionTerminal.tsx`](src/components/ExecutionTerminal.tsx):
- **HTML / XML / CSS**: Live isolated `iframe` DOM & stylesheet preview sandbox.
- **JavaScript / TypeScript**: Instant in-browser execution with captured console output.
- **Python & Bash**: Interactive evaluation with a simulated virtual filesystem (`app.py`, `data.csv`, `index.html`, etc.).
- **SQL / MySQL / PostgreSQL**: In-browser query engine preloaded with sample relational tables (`users`, `courses`, `scores`) and formatted ASCII result tables.
- **Compiled Languages**: Syntax, type, and output simulation with compiler-style banners for **C, C++, Java, Go, Rust, C#, PHP, R, Swift, and Kotlin**.
- **Teacher Diagnostics**: Contextual praise, tips, and error explanations rendered in [`TeacherExplainer.tsx`](src/components/TeacherExplainer.tsx).

### 2. 60 Curated Course Tracks
Structured topic curricula under [`src/data/courses/`](src/data/courses):

| Domain | Included Tracks |
| :--- | :--- |
| **Web & Frontend** | `HTML` · `CSS` · `Tailwind CSS` · `Sass` · `Bootstrap` · `JavaScript` · `TypeScript` · `React` · `Next.js` · `Vue` · `Angular` · `AngularJS` · `jQuery` |
| **Backend & APIs** | `Python` · `FastAPI` · `Django` · `Node.js` · `Go` · `Rust` · `Java` · `C#` · `ASP.NET` · `PHP` · `Ruby` · `GraphQL` |
| **Databases & Data** | `SQL` · `MySQL` · `PostgreSQL` · `MongoDB` · `Redis` · `NumPy` · `Pandas` · `SciPy` · `R` · `Data Science` · `Excel` |
| **Systems, Mobile & Cloud** | `C` · `C++` · `Kotlin` · `Swift` · `Dart` · `Flutter` · `Docker` · `Kubernetes` · `AWS` · `Bash` · `Git` · `System Design` |
| **AI, CS & Security** | `AI` · `Generative AI` · `PyTorch` · `DSA` · `Cybersecurity` · `Solidity` |
| **Foundations** | `Intro to Programming` · `Intro to HTML & CSS` · `XML` · `How-To` · `Dev Tools` |

### 3. Guided Pathways, Quizzes & Arena
- **Learning Pathways** ([`learningPaths.ts`](src/data/learningPaths.ts)): Multi-step roadmaps such as *Build Your First Web Page*, *Frontend Builder*, *Data Explorer*, and *Backend Builder*.
- **Topic Quizzes & Projects** ([`TopicQuiz.tsx`](src/learning/TopicQuiz.tsx), [`TopicProject.tsx`](src/learning/TopicProject.tsx)): Reinforce concepts immediately after each lesson.
- **Learner Profiles & Leaderboard** ([`ProfilePage.tsx`](src/learning/ProfilePage.tsx), [`LeaderboardPage.tsx`](src/learning/LeaderboardPage.tsx)): Track XP, progress, and rankings in the SkillBase Arena.

### 4. Visual Craft & Performance
- **3D Glass Hero & Custom Cursor**: Interactive WebGL/Three.js hero backdrop ([`GlassHeroBackground.tsx`](src/components/GlassHeroBackground.tsx)), ASCII cursor trail ([`AsciiCursor.tsx`](src/components/AsciiCursor.tsx)), and smooth scrolling via **Lenis**.
- **Offline-Ready PWA**: Service worker caching ([`public/sw.js`](public/sw.js)), web manifest ([`public/site.webmanifest`](public/site.webmanifest)), and production headers/rewrites in [`vercel.json`](vercel.json).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React `19.2`, React Router `7.18` |
| **Language** | TypeScript `5.9` |
| **Build Tool** | Vite `7.3` (`vite-plugin-singlefile`) |
| **Styling** | Tailwind CSS `4.1`, `clsx`, `tailwind-merge` |
| **3D & Motion** | Three.js `0.186`, Lenis `1.3` |
| **Icons** | Lucide React, Simple Icons |

---

## Project Structure

```text
Skill-Base/
├── public/                     # Static assets, logos, PWA manifest & service worker
├── scripts/                    # Asset processing utilities
├── src/
│   ├── components/             # Playground, ExecutionTerminal, 3D hero, motion & UI
│   ├── data/
│   │   ├── courses/            # 60 course profiles & type definitions
│   │   ├── content*.ts         # Lesson content & code examples
│   │   ├── learningPaths.ts    # Guided multi-lesson tracks
│   │   └── navigation.ts       # Sidebar & route navigation map
│   ├── learning/               # Auth, XP store, quizzes, projects, profile & leaderboard
│   ├── pages/                  # Legal pages & 404 handler
│   ├── utils/
│   │   └── executionEngine.ts  # Multi-language client-side runner & teacher feedback
│   ├── App.tsx                 # App router, course pages & scroll chrome
│   └── main.tsx                # Application entry point
├── index.html                  # SEO meta tags, fonts & SW registration
├── package.json                # Scripts & dependencies
├── vercel.json                 # SPA rewrites & security/cache headers
└── vite.config.ts              # Vite + Tailwind + React configuration
```

---

## Getting Started

### Prerequisites
- **Node.js** `18+` (recommended `20+`)
- **npm** `9+`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Naserkhan07/Skill-Base.git
cd Skill-Base

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

The app will be available at **`http://localhost:5173/`**.

### Production Build

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment

This repository includes a preconfigured [`vercel.json`](vercel.json) with SPA fallback rewrites, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), and immutable asset caching. Push to GitHub and import the repository in **Vercel** for zero-config deployment.

---

<div align="center">

Built with curiosity and code — **SkillBase**

</div>
