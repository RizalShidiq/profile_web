# Antigravity CLI Specification: Portfolio Web App Migration

## 1. Project Overview
This specification outlines the migration of Rizal Nur Afifuddin Shidiq's static HTML portfolio into a dynamic web application.
- **Frontend:** React.js / Next.js
- **Styling:** Tailwind CSS
- **CMS:** Sanity.io
- **Deployment:** Vercel

## 2. Design System & Theming (Tailwind CSS)
The existing design system must be preserved and migrated into the `tailwind.config.js` file:
- **Colors:**
  - `primary`: "#36e27b"
  - `background-light`: "#f6f8f7"
  - `background-dark`: "#112117"
  - `surface-dark`: "#1A2E22"
- **Typography:**
  - Font Family: 'Spline Sans', sans-serif
- **Border Radius:**
  - `DEFAULT`: "1rem", `lg`: "2rem", `xl`: "3rem", `full`: "9999px"

## 3. Global Styles & Scripts
- **CSS Additions:** 
  - Ensure `scroll-behavior: smooth` is applied globally.
  - Port the `.glass-nav` class (background: rgba(17, 33, 23, 0.8), backdrop-filter: blur(12px)).
  - Set `scroll-margin-top: 80px` for all section elements to account for the fixed navbar.
- **JavaScript Features:**
  - Implement an `IntersectionObserver` or scroll event listener in React to highlight the active navigation link based on the scroll position.
  - Ensure smooth scrolling for anchor links.

## 4. Component Architecture
Break down the existing HTML into the following React components:

### 4.1 Global Components
- `<Navbar />`: Fixed top navigation with glassmorphism effect and mobile menu toggle.
- `<Footer />`: Static footer with copyright and links.

### 4.2 Page Sections (Home)
- `<HeroSection />`: Contains the introductory text, "Available for work" ping indicator, and profile image with the decorative background blob.
- `<AboutSection />`: Two-column layout with the abstract code image and personal details (Age, Location, Email).
- `<SkillsSection />`: Grid of skill cards (HTML/CSS, JavaScript, React/Next.js, UI/UX Design) with progress bars.
- `<ProjectsSection />`: Displays recent projects. This section must be updated to fetch data dynamically from Sanity CMS instead of hardcoded HTML cards.
- `<ContactSection />`: Contact form UI and social links.

## 5. Sanity CMS Data Schema
To allow easy updates without touching the code, implement the following document schemas in Sanity Studio:

### 5.1 Project Schema (`project.js`)
- `title` (String): Project name.
- `slug` (Slug): URL-friendly identifier.
- `coverImage` (Image): Project screenshot/thumbnail.
- `summary` (String): Short description for the project card.
- `techStack` (Array of Strings): Technologies used (e.g., "React", "Tailwind").
- `demoUrl` (URL): Link to the live project.
- `repoUrl` (URL): Link to the source code.
- `content` (PortableText): Detailed case study or description.

### 5.2 Blog Post Schema (`post.js`)
- `title` (String): Blog post title.
- `slug` (Slug): URL-friendly identifier.
- `mainImage` (Image): Cover image.
- `publishedAt` (Datetime): Publication date.
- `body` (PortableText): The content of the blog post.

## 6. Dynamic Routing (Next.js)
- `/`: Home page displaying static sections and fetching top 3 recent projects.
- `/projects`: Page listing all projects fetched from CMS.
- `/projects/[slug]`: Dynamic route for individual project details.
- `/blog`: Page listing all blog posts.
- `/blog/[slug]`: Dynamic route for reading a specific blog post.
