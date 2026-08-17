import { getHeroData, getAboutData } from "@/services/portfolioService";

export default async function HeroSection() {
  const [heroData, aboutData] = await Promise.all([
    getHeroData(),
    getAboutData(),
  ]);

  return (
    <section
      className="hero-section relative z-10 min-h-screen flex flex-col justify-center py-28 px-6"
      id="home"
    >
      <div className="container max-w-4xl mx-auto text-center">
        {/* Profile Avatar */}
        <div className="profile-image-wrapper mb-8">
          <div className="profile-image">
            <div
              className="image-placeholder w-full h-full rounded-full"
              style={{
                backgroundImage: `url('${heroData.heroImage}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
          </div>
        </div>

        {/* Name and Role */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 tracking-tight">
          {heroData.name}
        </h1>
        <p className="text-lg sm:text-xl text-primary font-semibold mb-8 tracking-wide">
          {heroData.role}
        </p>

        {/* Unified About Description */}
        <div className="max-w-3xl mx-auto space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed mb-10">
          <p>{aboutData.aboutDescription1}</p>
          <p>{aboutData.aboutDescription2}</p>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            className="px-8 py-3.5 bg-primary-gradient text-white rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_25px_rgba(102,126,234,0.35)] inline-flex items-center gap-2"
            href={heroData.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-xl">download</span>
            Download CV
          </a>

          <a
            className="px-8 py-3.5 bg-surface-dark border border-border-card text-white hover:text-primary hover:border-primary rounded-full font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/10 inline-flex items-center gap-2"
            href="#contact"
          >
            <span className="material-symbols-outlined text-xl">mail</span>
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
