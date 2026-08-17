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
    </section>
  );
}
