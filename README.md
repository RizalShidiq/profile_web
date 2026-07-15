# Rizal Shidiq - Web Profile

A modern, dynamic, and fully CMS-driven web profile portfolio. Built to showcase skills, experience, and contact information with a premium design aesthetic.

## Features

- **Fully CMS Driven:** All content (Hero, About, Skills, Contact) can be edited via the integrated Sanity CMS without touching the code.
- **Modern UI:** Premium design with dark mode, glassmorphism, dynamic gradients, and smooth hover animations.
- **Responsive:** Optimized for mobile, tablet, and desktop viewing.
- **Sections:**
  - Hero: Introduction and call-to-action
  - About: Detailed background
  - Skills: Technology stack categorization
  - Contact: Connect via Email, GitHub, LinkedIn, and Instagram

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **CMS:** [Sanity](https://www.sanity.io/) (integrated via `next-sanity` with embedded Studio)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Deployment:** Optimized for Vercel / Cloudflare Pages

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add your Sanity project details:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the website.

## Managing Content

This project uses an embedded Sanity Studio. 
To edit the website's content, simply navigate to the `/studio` route:
**[http://localhost:3000/studio](http://localhost:3000/studio)**

Once logged in, you can modify the text, links, and elements of the website. Data is fetched dynamically, meaning content updates are reflected immediately without needing a new deployment!

## Deployment

The easiest way to deploy this Next.js app is to use [Vercel](https://vercel.com/):
1. Push your code to GitHub.
2. Import the project in Vercel.
3. Add the `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` environment variables in Vercel settings.
4. Deploy!
