# Shubham Aher — Associate Consultant & Software Engineer Portfolio

[![Angular 21](https://img.shields.io/badge/Angular-21.0-DD0031.svg?style=flat&logo=angular)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6.svg?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![CI Pipeline](https://github.com/shubham-aher/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/shubham-aher/portfolio/actions/workflows/ci.yml)
[![SonarCloud](https://img.shields.io/badge/SonarCloud-Quality%20Gate-F3702A.svg?style=flat&logo=sonarcloud)](https://sonarcloud.io/)
[![CodeQL Security](https://github.com/shubham-aher/portfolio/actions/workflows/codeql.yml/badge.svg)](https://github.com/shubham-aher/portfolio/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **Associate Consultant | Software Engineer | Angular | TypeScript | Node.js | AWS Serverless | Generative AI**

A high-performance personal portfolio web application built with **Angular 21**, strict **TypeScript**, **SCSS**, and **Angular Signals**. Designed with a minimal, dark-mode-first aesthetic inspired by Apple, Linear, and modern enterprise software architectures.

---

## 🌟 Key Highlights & Features

* **Cybernetic HUD Entrance Animation**: Interactive initial site load preloader featuring rotating dual-orbit HUD rings, a glowing `< SA />` monogram core, and a real-time progress counter (`0% → 100%`).
* **Dynamic Typewriter Role Cycler**: Reactive Signal-based typewriter effect cycling through localized roles (`Software Engineer`, `Frontend Developer`, `Backend Developer`, `Cloud & Full-Stack Engineer`).
* **3D Planetary Tech Orbit Visual**: Glowing central monogram core with 3D tilted planetary orbital rings, ascending neural branch lines, and 13 interactive floating canopy tech nodes with glowing halos and tooltips.
* **Interactive Key Impact & Achievements Modal**: Experience section timeline with accessible frosted-glass modal dialogs showcasing quantitative metrics and architectural impact.
* **6 Enterprise Project Case Studies**: In-depth breakdowns of production systems (*Stock Literature Management*, *My Classroom Economy*, *Webchat Platform*, *Call Deflection Platform*, *Amaze Chatbot Frontend*, *API Hub Marketplace*).
* **Multilingual Localization (i18n)**: Instant switching between **English (EN)**, **Hindi (HI)**, **German (DE)**, and **Spanish (ES)** via a frosted glass dropdown.
* **Live Contact Form**: Client-side reactive form validation with zero-backend AJAX email delivery to `shubhamaher32132@gmail.com` and pre-filled Gmail/Mail client fallback.
* **Comprehensive CI/CD & Code Quality**: Automated GitHub Actions workflows for **CI Build/Typecheck**, **SonarCloud Code Quality**, **CodeQL Security Scanning**, and **GitHub Pages Continuous Deployment**.

---

## 🏗️ Architecture & Project Structure

```text
src/
├── app/
│   ├── core/
│   │   ├── constants/        # Centralized site data, experiences, projects & config
│   │   ├── models/           # Strict TypeScript interfaces & types
│   │   └── services/         # I18nService, ThemeService, SeoService
│   ├── layout/
│   │   ├── navbar/           # Sticky backdrop-blur navbar + compact language dropdown
│   │   └── footer/           # Minimal footer with verified social links & copyright
│   ├── shared/
│   │   ├── components/       # Preloader, SectionHeading, Button, TechBadge, SkillCard, ScrollProgress, ScrollToTop
│   │   ├── directives/       # RevealDirective (IntersectionObserver)
│   │   └── pipes/            # TranslatePipe
│   ├── features/
│   │   ├── home/             # Hero, Typewriter, Career Vision, Planetary Tech Tree
│   │   ├── about/            # Story, Metrics, Education, Certifications, Spoken Languages, Pillars
│   │   ├── experience/       # 3 Progressive Capgemini roles + Key Impact Modal Dialog
│   │   ├── projects/         # 6 Enterprise case studies & Project detail sub-route
│   │   ├── skills/           # Categorized vector SVG card grid with filter tabs
│   │   └── contact/          # Live email form + Gmail fallback + 1-click email copy
│   ├── app.config.ts         # Router providers, HttpClient & error listeners
│   ├── app.routes.ts         # Lazy-loaded route declarations
│   └── app.ts                # Application root shell with Preloader
├── assets/
│   ├── i18n/                 # Translation dictionaries (en, hi, de, es)
│   └── resume/               # Official PDF resume storage
└── styles/
    ├── _variables.scss       # Design tokens (colors, spacing, radii, shadows)
    ├── _mixins.scss          # Breakpoints, glassmorphism, flex helpers
    └── styles.scss           # SCSS entry point
```

---

## 🚀 Getting Started

### Prerequisites

* **Node.js**: `v20.x` or higher
* **npm**: `v10.x` or higher
* **Angular CLI**: `21.x`

### Installation & Run

1. Clone repository:
   ```bash
   git clone https://github.com/shubham-aher/portfolio.git
   cd portfolio/shubham-aher-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200/`.

4. Run production build:
   ```bash
   npm run build
   ```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
