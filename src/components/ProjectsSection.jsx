import { client } from "@/sanity/client";

export default async function ProjectsSection() {
  let projects = [];
  
  try {
    // Fetch 3 most recent projects from Sanity
    projects = await client.fetch(
      `*[_type == "project"] | order(_createdAt desc)[0...3]{
        _id,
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
        _id: "1",
        title: "E-Commerce Dashboard",
        summary: "A modern admin dashboard for an e-commerce platform.",
        coverImage: "/img/1.jpg",
        techStack: ["Next.js", "Tailwind CSS", "Sanity"],
        demoUrl: "#",
        repoUrl: "#"
      },
      {
        _id: "2",
        title: "AI Image Generator",
        summary: "Web app that generates images using OpenAI API.",
        coverImage: "/img/1.jpg",
        techStack: ["React", "Node.js", "OpenAI"],
        demoUrl: "#",
        repoUrl: "#"
      }
    ];
  }

  return (
    <section className="py-20 px-6 relative" id="projects">
      <div className="max-w-6xl mx-auto">
          <h2 className="section-title-design mb-16">Recent Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={project._id || index} className="group bg-surface-dark rounded-2xl overflow-hidden border border-border-card hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
              <div className="relative h-48 overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.coverImage})` }}
                ></div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                  <div className="flex items-center gap-4">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center flex-1 gap-2 py-2 bg-primary-gradient text-white rounded-lg font-bold text-sm hover:bg-opacity-90 transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">visibility</span> View Demo
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center flex-1 gap-2 py-2 bg-transparent border border-border-card text-white rounded-lg font-bold text-sm hover:border-primary hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">code</span> View Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack?.map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-surface-dark text-gray-300 text-xs rounded border border-border-card">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <a href="https://github.com/RizalShidiq" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3 bg-surface-dark border border-border-card hover:border-primary text-white hover:text-primary rounded-full font-bold transition-all hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
            View more <span className="material-symbols-outlined text-base">open_in_new</span>
          </a>
        </div>
      </div>
    </section>
  );
}
