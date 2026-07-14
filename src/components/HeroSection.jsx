import { client } from "@/sanity/client";

export default async function HeroSection() {
  let profile = null;
  try {
    profile = await client.fetch(
      `*[_type == "profile"][0]{ 
        name, 
        role, 
        "heroImage": heroImage.asset->url, 
        "cvUrl": cvFile.asset->url 
      }`
    );
  } catch (error) {
    console.error("Sanity fetch error:", error.message);
  }

  const data = {
    name: profile?.name || "Rizal Nur Afifuddin Shidiq",
    role: profile?.role || "Web Developer",
    heroImage: profile?.heroImage || "/img/1.jpg",
    cvUrl: profile?.cvUrl || "#"
  };

  return (
    <section className="relative pt-32 pb-20 px-6 min-h-screen flex items-center justify-center" id="home">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-dark border border-[#254632] text-xs font-medium text-primary uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for work
          </div>
          <h2 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
            Hi, I’m {data.name}, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#254632]">{data.role}</span>
          </h2>
          <div className="flex gap-4 mt-4">
            <a
              className="px-8 py-3 bg-primary text-[#112117] rounded-full font-bold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(54,226,123,0.3)]"
              href={data.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-br from-primary to-[#112117] rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#254632] bg-surface-dark">
            <div
              className="w-full h-full bg-cover bg-center"
              title="Professional portrait"
              style={{ backgroundImage: `url('${data.heroImage}')` }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
