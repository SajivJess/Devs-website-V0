# 🌐 TechSociety — Devs Website (V0)

> **Animated Next.js community landing page for TechSociety — *"Innovate. Create. Elevate."***

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-Radix%20UI-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Animation-Framer%20Motion-0055FF?logo=framer&logoColor=white)

---

## 📋 Project Description

**TechSociety Landing Page (V0)** is a modern, interactive community website built with Next.js, TypeScript, Tailwind CSS, Radix UI, and Framer Motion. It showcases the tech club's mission, core team, gallery, video highlights, and contact workflow with rich motion design and particle/glitch visual effects.

## 💡 Innovation

- **Motion-First Visual Identity:** Combines custom particle canvases, glitch CSS effects, scroll-linked `useScroll`/`useTransform` parallax, and a branded loading screen.
- **Modular Accessible Components:** Built on composable **Radix UI** primitives with clean modal experiences for media (`VideoModal`, `GalleryModal`).

## ✨ Features

- **Interactive Hero & Loading Experience** — Animated typography (`Poppins`), particle background, and glitch accents.
- **Core Team Showcase** — Responsive gallery with team member profiles and imagery.
- **Video & Photo Modals** — Interactive preview modals for events and community highlights.
- **Email / Contact Integration** — Supports SMTP configuration via local environment variables (excluded from Git).
- **Theme Support** — Configured with `ThemeProvider` for cohesive dark/modern styling.

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js (App Router), React, TypeScript |
| **UI & Styling** | Tailwind CSS, Radix UI, Lucide / shadcn components |
| **Animation** | Framer Motion, custom particle & glitch CSS effects |
| **Font / Config** | Google Fonts (`Poppins`), PostCSS, static export ready |

## 🚀 Getting Started

```bash
# Install dependencies
npm install     # or: pnpm install

# Configure local SMTP env variables (do NOT commit .env files)
# SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS

# Start dev server
npm run dev

# Build for production
npm run build
```

> **Security Note:** `.env.local.ts` and all `.env*` files containing SMTP credentials are excluded via `.gitignore`.
