import { getExperienceData } from "@/services/portfolioService";

export default async function ExperienceSection() {
  const experiences = await getExperienceData();

  return (
    <section className="py-20 px-6 relative" id="experience">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title-design mb-16">Work Experience</h2>

        <div className="flex flex-col gap-8">
          {experiences.map((exp) => (
            <div
              key={exp._id}
              className="bg-surface-dark border border-border-card rounded-2xl p-8 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <h4 className="text-primary font-medium text-lg mt-1">
                    {exp.company}
                  </h4>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {exp.location && (
                    <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                      <span className="material-symbols-outlined text-sm text-gray-400">
                        location_on
                      </span>
                      {exp.location}
                    </span>
                  )}
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                    {exp.period}
                  </span>
                </div>
              </div>

              {exp.description && (
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                  {exp.description}
                </p>
              )}

              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="space-y-2.5 mb-6">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                      <span className="material-symbols-outlined text-primary text-base mt-0.5 shrink-0">
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {exp.technologies && exp.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border-card">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-surface-dark text-gray-300 text-xs rounded-lg border border-border-card"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
