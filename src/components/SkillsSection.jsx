import { client } from "@/sanity/client";

export default async function SkillsSection() {
  let skills = [];
  try {
    skills = await client.fetch(
      `*[_type == "skill"] | order(order asc){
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
      { name: "HTML & CSS", icon: "html", percentage: 95 },
      { name: "JavaScript", icon: "javascript", percentage: 85 },
      { name: "React / Next.js", icon: "code_blocks", percentage: 80 },
      { name: "UI/UX Design", icon: "brush", percentage: 75 },
    ];
  }

  return (
    <section className="py-20 px-6" id="skills">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 text-center">
          <h3 className="text-primary font-bold text-sm uppercase tracking-widest mb-2">My Expertise</h3>
          <h2 className="text-3xl font-bold text-white">Skills &amp; Tools</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div key={index} className="bg-surface-dark p-6 rounded-2xl border border-[#254632] hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 rounded-full bg-[#112117] flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined text-primary text-2xl">{skill.icon}</span>
              </div>
              <h4 className="text-white font-bold mb-2">{skill.name}</h4>
              <div className="w-full bg-[#112117] rounded-full h-1.5 mb-1">
                <div className="bg-primary h-1.5 rounded-full" style={{ width: `${skill.percentage}%` }}></div>
              </div>
              <span className="text-xs text-primary font-medium">{skill.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
