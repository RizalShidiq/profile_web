import { getProjectsData } from "@/services/portfolioService";

export default async function ProjectsSection() {
  const projects = await getProjectsData(6);

  return (
    <section className="py-20 px-6 relative" id="projects">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="section-title-design">Recent Projects</h2>
          <p className="text-gray-400 text-sm mt-3 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Synced live from GitHub repositories
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project._id || index}
              className="group bg-surface-dark rounded-2xl overflow-hidden border border-border-card hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-surface-dark border-b border-border-card">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${project.coverImage})` }}
                ></div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  {project.demoUrl && (
                    <a
                      className="w-12 h-12 bg-primary rounded-full text-white hover:scale-110 transition-transform flex items-center justify-center shadow-lg"
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Live Demo"
                    >
                      <span className="material-symbols-outlined text-xl">
                        visibility
                      </span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      className="w-12 h-12 bg-surface-dark border border-border-card rounded-full text-white hover:border-primary hover:text-primary hover:scale-110 transition-all flex items-center justify-center shadow-lg"
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Source Code"
                    >
                      <span className="material-symbols-outlined text-xl">
                        code
                      </span>
                    </a>
                  )}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  {project.stars > 0 && (
                    <span className="inline-flex items-center gap-1 text-xs text-yellow-400 bg-surface-dark px-2 py-0.5 rounded border border-border-card">
                      <span className="material-symbols-outlined text-xs">
                        star
                      </span>
                      {project.stars}
                    </span>
                  )}
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {project.summary}
                </p>

                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border-card">
                    {project.techStack?.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-surface-dark text-gray-300 text-xs rounded-lg border border-border-card"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="https://github.com/RizalShidiq?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-surface-dark border border-border-card hover:border-primary text-white hover:text-primary rounded-full font-bold transition-all hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
          >
            Explore all repositories on GitHub{" "}
            <span className="material-symbols-outlined text-base">
              open_in_new
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
