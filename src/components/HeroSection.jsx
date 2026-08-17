import { getHeroData } from "@/services/portfolioService";

export default async function HeroSection() {
  const data = await getHeroData();

  return (
    <section
      className="hero-section relative z-10 min-h-screen flex flex-col justify-center"
      id="home"
    >
      <div className="container mx-auto px-6">
        <div className="profile-image-wrapper">
          <div className="profile-image">
            <div
              className="image-placeholder"
              style={{
                backgroundImage: `url('${data.heroImage}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
          </div>
        </div>

        <h1 className="hero-title">{data.name}</h1>
        <p className="hero-subtitle">{data.role}</p>

        <div className="hero-tags mt-6 justify-center">
          <a
            className="px-8 py-3 bg-primary-gradient text-white rounded-full font-bold transition-transform hover:scale-105 shadow-[0_0_20px_rgba(102,126,234,0.3)] inline-block"
            href={data.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Scroll Down Arrow Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <a
          href="#about"
          className="group flex flex-col items-center gap-1.5 text-gray-400 hover:text-primary transition-colors focus:outline-none"
          aria-label="Scroll down to About Me"
        >
          <span className="text-xs uppercase tracking-widest font-semibold opacity-70 group-hover:opacity-100 transition-opacity">
            Scroll Down
          </span>
          <div className="w-10 h-10 rounded-full bg-surface-dark border border-border-card group-hover:border-primary flex items-center justify-center transition-all group-hover:scale-110 shadow-lg shadow-black/20">
            <span className="material-symbols-outlined text-2xl text-primary animate-bounce">
              keyboard_arrow_down
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
