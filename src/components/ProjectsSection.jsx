import { getProjectsData } from "@/services/portfolioService";
import ProjectsClient from "./ProjectsClient";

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

        <ProjectsClient projects={projects} />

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
