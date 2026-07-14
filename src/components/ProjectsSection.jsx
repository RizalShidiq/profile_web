import Link from "next/link";
import { client } from "@/sanity/client";

export default async function ProjectsSection() {
  let projects = [];
  
  try {
    // Fetch 3 most recent projects from Sanity
    projects = await client.fetch(
      `*[_type == "project"] | order(_createdAt desc)[0...3]{
        title,
        "slug": slug.current,
        "coverImage": coverImage.asset->url,
        summary,
        techStack,
        demoUrl,
        repoUrl
      }`
    );
  } catch (error) {
    console.error("Sanity fetch error:", error.message);
  }

  // Fallback data if Sanity is not yet configured or returns empty
  if (!projects || projects.length === 0) {
    projects = [
      {
        title: "E-Commerce Dashboard",
        summary: "A comprehensive dashboard for online retailers to manage inventory, sales, and analytics in real-time.",
        coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxVQArxl2Ry8Tleffifln0deIF524L5nmpByJrjU2LIhIrG7A0KlN56E9YkHXoEXjobJsnT4EB6JSnv7mTC9-8IzJoKXhg5R-d4BrvaSp50R10l1fYuhYQfLrwV8URrudhaIUcCoc44_DIzw_m0BOxyHcIbYMNboTeVzb9chmLwdOgnV0piDYWnaGEObPu09R55Fx0_vmdmewQP-uMtH1o7zvT7LiXn_-mO4lrB2AhPatqi7BtG-KErPNolV8-WECegqV-xvX5IIiT",
        techStack: ["React", "Tailwind"],
        slug: "e-commerce-dashboard",
      },
      {
        title: "Finance Tracker App",
        summary: "Mobile-first web application that helps users track expenses, set budgets, and visualize spending habits.",
        coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5oK0oiz7p9sYm6-cTgUhFi6p3IxrvrU2wI9cOyPZNdHPuaP-e08BAfklbJZxA6eW45lukSwMDZa_0uFGvCqB0_QcnnVfAi5llaPMJLONb6sFJ7hMHI2HGe6qCZcnX4Ov_d-Q493ogfEL5ede0Y3ftD0Zpe5K0PVKGpADKNLl372Mn5wAnDvhtTPOUNGRXX-_F4Lq3YFab_TCh83eoITYsqM7T_g_ClMuPitmG6wYfBZfaofXnTeajiTUv1WBpxamAACocIyKE7c8i",
        techStack: ["Vue.js", "Firebase"],
        slug: "finance-tracker-app",
      },
      {
        title: "Travel Agency Landing",
        summary: "High-performance landing page with modern animations and seamless booking integration.",
        coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKimHETNYddnuoWrimT0j7h-rUlCUDOo6BGNFqRjPogHDoQBWMIlYsunPlLEiBYmu9g83rEGT37DCxgoYuzYbw208hIiGAkj8CskEhdHphpOBaEpPqXa-11-qjkzsHuadVg7aGAyqUb4xW47gA2QuiPomY5W7oArkeFUjXPp7byIOlsY2jK2RfrUpKcnQvNN4UNUxxzBs4wlxusArMTf7cwANubisIa6456_hBqTDm4Trbc6uV7hcCj5TfSbyLl99CSlSfXronNRZm",
        techStack: ["Next.js", "Framer"],
        slug: "travel-agency-landing",
      }
    ];
  }

  return (
    <section className="py-20 px-6 bg-surface-dark/30" id="projects">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex justify-between items-end">
          <div>
            <h3 className="text-primary font-bold text-sm uppercase tracking-widest mb-2">Portfolio</h3>
            <h2 className="text-3xl font-bold text-white">Recent Projects</h2>
          </div>
          <Link href="/projects" className="hidden md:flex items-center gap-1 text-primary text-sm font-bold hover:gap-2 transition-all">
            View All Projects <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-[#112117] rounded-2xl overflow-hidden border border-[#254632] hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
              <Link href={`/projects/${project.slug}`}>
                <div className="relative h-48 overflow-hidden cursor-pointer">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${project.coverImage})` }}
                  ></div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    {project.demoUrl && (
                      <a className="p-2 bg-primary rounded-full text-[#112117] hover:scale-110 transition-transform" href={project.demoUrl} title="View Demo">
                        <span className="material-symbols-outlined">visibility</span>
                      </a>
                    )}
                    {project.repoUrl && (
                      <a className="p-2 bg-white rounded-full text-[#112117] hover:scale-110 transition-transform" href={project.repoUrl} title="View Code">
                        <span className="material-symbols-outlined">code</span>
                      </a>
                    )}
                  </div>
                </div>
              </Link>
              <div className="p-6">
                <Link href={`/projects/${project.slug}`}>
                  <h4 className="text-white text-xl font-bold mb-2 hover:text-primary transition-colors cursor-pointer">{project.title}</h4>
                </Link>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack?.map((tech, i) => (
                    <span key={i} className="text-[10px] font-bold px-3 py-1 bg-surface-dark text-primary rounded-full uppercase tracking-wider">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center md:hidden">
          <Link href="/projects" className="inline-flex items-center gap-1 text-primary text-sm font-bold hover:gap-2 transition-all">
            View All Projects <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
