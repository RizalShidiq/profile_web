import { getSkillsData } from "@/services/portfolioService";

export default async function SkillsSection() {
  const skills = await getSkillsData();

  return (
    <section className="py-20 px-6" id="skills">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title-design mb-16">Skills & Tools</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill._id}
              className="bg-surface-dark border border-border-card rounded-2xl p-6 flex flex-col items-center gap-4 hover:border-primary hover:bg-surface-dark transition-all group"
            >
              <div className="w-16 h-16 rounded-full bg-surface-dark flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(102,126,234,0.1)] group-hover:shadow-[0_0_20px_rgba(102,126,234,0.3)]">
                <span className="material-symbols-outlined text-3xl text-primary">{skill.icon}</span>
              </div>
              <div className="text-center w-full">
                <h4 className="text-white font-bold mb-2">{skill.name}</h4>
                <div className="w-full bg-surface-dark rounded-full h-1.5 overflow-hidden mb-2">
                  <div className="bg-primary h-1.5 rounded-full" style={{ width: `${skill.percentage}%` }}></div>
                </div>
                <span className="text-xs text-primary font-medium">{skill.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
