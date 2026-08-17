# 🚀 Rizal Shidiq - Personal Portfolio Website

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-blue?style=flat&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![Sanity CMS](https://img.shields.io/badge/Sanity-6.4-f03e2f?style=flat&logo=sanity)](https://www.sanity.io/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

A modern, dynamic, and fully CMS-driven personal portfolio website. Built with Next.js App Router, Tailwind CSS v4, and Sanity Headless CMS to showcase projects, technical skills, articles, and contact information with a sleek dark glassmorphism design.

---

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running Locally](#running-locally)
- [Content Management (Sanity Studio)](#-content-management-sanity-studio)
- [Available Scripts](#-available-scripts)
- [Deployment](#-deployment)
- [License](#-license)

---

## ✨ Features

- **🎨 Modern Dark & Glassmorphism Design**: Sleek dark theme with floating ambient orbs, backdrop blur cards, and smooth CSS micro-interactions.
- **⚡ Next.js App Router & React 19**: Server Components for fast page loads and optimized Core Web Vitals.
- **📝 Headless CMS Integration**: Powered by Sanity CMS with embedded Studio at `/studio` for real-time content editing.
- **🛡️ High Resilience (Fallback Architecture)**: Built-in local fallback data ensuring the website remains fully operational even if the CMS is offline.
- **📱 Fully Responsive**: Fluid layouts optimized for mobile, tablet, and wide desktop screens.
- **🔍 Active ScrollSpy Navigation**: Sticky navbar with automatic active section highlighting and responsive mobile menu.
- **📖 In-Page Article Modal Reader**: Read full blog articles directly on the page via an accessible rich-text modal without page reload.
- **🧩 Clean Code Architecture**: Decoupled service layer (`portfolioService.js`) and centralized fallback constants.

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **UI Library** | [React 19](https://react.dev/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) (CSS `@theme` Tokens) |
| **Headless CMS** | [Sanity v6](https://www.sanity.io/) & [`next-sanity`](https://github.com/sanity-io/next-sanity) |
| **Rich Text Rendering** | `@portabletext/react` |
| **Icons & Typography** | Google Material Symbols, Spline Sans Font |
| **Linter** | [ESLint v9](https://eslint.org/) |

---

## 📂 Project Structure

```text
profile-web/
├── public/                     # Static assets (images, icons)
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── globals.css         # Global styles, variables & Tailwind CSS v4 setup
│   │   ├── layout.js           # Root layout with ambient background decorations
│   │   ├── page.js             # Portfolio home page
│   │   └── studio/             # Embedded Sanity Studio route (/studio)
│   ├── components/             # Reusable UI Components
│   │   ├── AboutSection.jsx    # About me section
│   │   ├── BlogClient.jsx      # Interactive blog cards & modal viewer
│   │   ├── BlogSection.jsx     # Blog container (Server Component)
│   │   ├── ContactSection.jsx  # Social links & contact card grid
│   │   ├── Footer.jsx          # Dynamic footer
│   │   ├── HeroSection.jsx     # Hero banner with avatar & CV download
│   │   ├── Navbar.jsx          # Glassmorphism navbar with scroll spy
│   │   ├── ProjectsSection.jsx # Recent projects showcase
│   │   └── SkillsSection.jsx   # Technical skills with progress bars
│   ├── constants/
│   │   └── fallbackData.js     # Centralized default & fallback content
│   ├── sanity/
│   │   ├── client.js           # Sanity client configuration
│   │   ├── sanity.config.js    # Sanity Studio configuration
│   │   └── schemaTypes/        # Schemas (hero, about, skill, project, post, contact, footer)
│   └── services/
│       └── portfolioService.js # Data-fetching service layer with fallback resilience
├── .env.local                  # Local environment variables
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.18 or higher recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/RizalShidiq/profile_web.git
   cd profile-web
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

### Running Locally

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio website.

---

## 📝 Content Management (Sanity Studio)

This project features an **Embedded Sanity Studio**.

1. Start the development server (`npm run dev`).
2. Navigate to [http://localhost:3000/studio](http://localhost:3000/studio).
3. Log in with your Sanity account to manage:
   - **Hero**: Name, role, hero photo, and downloadable CV file.
   - **About**: Profile portrait, background descriptions.
   - **Skills**: List of technical skills, icons, and proficiency percentages.
   - **Projects**: Portfolio items with tech stacks, summaries, demo & repo links.
   - **Posts**: Blog articles with cover images and PortableText rich content.
   - **Contact**: Social URLs (GitHub, LinkedIn, Instagram) and email address.
   - **Footer**: Brand name and copyright statement.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server on `http://localhost:3000` |
| `npm run build` | Compiles and builds the production bundle |
| `npm run start` | Runs the built production server |
| `npm run lint` | Runs ESLint to check for code quality and syntax issues |

---

## 🚢 Deployment

The easiest way to deploy this Next.js app is using the [Vercel Platform](https://vercel.com/):

1. Push your code to GitHub.
2. Import the repository into [Vercel](https://vercel.com/new).
3. Add your Environment Variables (`NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`).
4. Click **Deploy**.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
