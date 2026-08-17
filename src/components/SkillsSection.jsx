import { getSkillsData } from "@/services/portfolioService";

export default async function SkillsSection() {
  const skills = await getSkillsData();

  return (
    <section className="py-20 px-6" id="skills">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title-design mb-12">Skills & Tools</h2>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
          {skills.map((skill) => (
            <div
              key={skill._id}
              className="group inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-surface-dark border border-border-card hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
            >
              {skill.icon && (
                <span className="material-symbols-outlined text-2xl text-primary group-hover:scale-110 transition-transform">
                  {skill.icon}
                </span>
              )}
              <span className="text-white font-medium text-base tracking-wide group-hover:text-primary transition-colors">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
