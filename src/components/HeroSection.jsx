import { getHeroData, getAboutData } from "@/services/portfolioService";

export default async function HeroSection() {
  const [heroData, aboutData] = await Promise.all([
    getHeroData(),
    getAboutData(),
  ]);

  return (
    <section
      className="relative z-10 min-h-screen flex flex-col justify-center py-28 px-6"
      id="home"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Sisi Kiri: Header Profil & Aksi */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Profile Avatar */}
            <div className="profile-image-wrapper mb-6">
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

            {/* Name & Role */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2 tracking-tight">
              {heroData.name}
            </h1>
            <p className="text-lg text-primary font-semibold mb-6 tracking-wide">
              {heroData.role}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full">
              <a
                className="px-7 py-3 bg-primary-gradient text-white rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(102,126,234,0.35)] inline-flex items-center gap-2 text-sm"
                href={heroData.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-lg">download</span>
                Download CV
              </a>

              <a
                className="px-7 py-3 bg-surface-dark border border-border-card text-white hover:text-primary hover:border-primary rounded-full font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/10 inline-flex items-center gap-2 text-sm"
                href="#contact"
              >
                <span className="material-symbols-outlined text-lg">mail</span>
                Get in Touch
              </a>
            </div>
          </div>

          {/* Sisi Kanan: Narasi Bio & Latar Belakang (About Me) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <div className="bg-surface-dark/60 rounded-3xl p-8 sm:p-10 border border-border-card backdrop-blur-md">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                About Me
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                Passionate about Web Engineering & Artificial Intelligence
              </h2>

              <div className="space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed mb-8">
                <p>{aboutData.aboutDescription1}</p>
                <p>{aboutData.aboutDescription2}</p>
              </div>

              {/* Quick Highlights */}
              <div className="grid sm:grid-cols-2 gap-4 pt-6 border-t border-border-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-xl">school</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Education</p>
                    <p className="text-sm font-semibold text-white">S1 Informatika (GPA 3.91)</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-xl">domain</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Enterprise Experience</p>
                    <p className="text-sm font-semibold text-white">IT Strategy & Arch @ BNI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
