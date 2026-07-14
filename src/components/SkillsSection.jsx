import { client } from "@/sanity/client";

export default async function SkillsSection() {
  let skills = [];
  try {
    skills = await client.fetch(
      `*[_type == "skill"] | order(order asc){
        _id,
        name,
        icon,
        percentage
      }`
    );
  } catch (error) {
    console.error("Sanity fetch error:", error.message);
  }

  if (!skills || skills.length === 0) {
    skills = [
      { _id: "1", name: "HTML & CSS", icon: "html", percentage: 95 },
      { _id: "2", name: "JavaScript", icon: "javascript", percentage: 85 },
      { _id: "3", name: "React / Next.js", icon: "code_blocks", percentage: 80 },
      { _id: "4", name: "UI/UX Design", icon: "brush", percentage: 75 },
    ];
  }

  return (
    <section className="py-20 px-6" id="skills">
      <div className="max-w-5xl mx-auto">
          <h2 className="section-title-design mb-16">Technologies I Use</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div key={skill._id} className="glass-card relative overflow-hidden before:absolute before:top-0 before:left-0 before:right-0 before:h-[3px] before:bg-primary-gradient before:scale-x-0 before:transition-transform before:duration-300 hover:before:scale-x-100 flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(102,126,234,0.1)] group-hover:shadow-[0_0_20px_rgba(102,126,234,0.3)]">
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
