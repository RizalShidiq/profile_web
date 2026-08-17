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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project._id || index}
              className="group bg-surface-dark rounded-2xl p-7 border border-border-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                {/* Top Bar: Icon + Action Links */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-surface-dark border border-border-card flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-[#0f0f1e] transition-colors">
                    <span className="material-symbols-outlined text-2xl">
                      folder_open
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.stars > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs text-yellow-400 bg-surface-dark px-2 py-1 rounded-md border border-border-card">
                        <span className="material-symbols-outlined text-xs">
                          star
                        </span>
                        {project.stars}
                      </span>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-surface-dark border border-border-card text-gray-300 hover:text-white hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all"
                        title="View Live Demo"
                      >
                        <span className="material-symbols-outlined text-lg">
                          visibility
                        </span>
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-surface-dark border border-border-card text-gray-300 hover:text-white hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all"
                        title="View Source Code on GitHub"
                      >
                        <span className="material-symbols-outlined text-lg">
                          code
                        </span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  <a
                    href={project.demoUrl || project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {project.title}
                  </a>
                </h3>

                {/* Project Summary / Description from README or Code */}
                <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-4">
                  {project.summary}
                </p>
              </div>

              {/* Tech Stack Tags */}
              <div className="pt-4 border-t border-border-card flex flex-wrap gap-2">
                {project.techStack && project.techStack.length > 0 ? (
                  project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-surface-dark text-primary text-xs font-medium rounded-lg border border-border-card"
                    >
                      {tech}
                    </span>
                  ))
                ) : (
                  <span className="px-3 py-1 bg-surface-dark text-gray-400 text-xs rounded-lg border border-border-card">
                    Code
                  </span>
                )}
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
