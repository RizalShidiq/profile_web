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
    <section className="hero-section relative z-10" id="home" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="container mx-auto px-6">
        <div className="profile-image-wrapper">
          <div className="profile-image">
            <div
              className="image-placeholder"
              style={{ backgroundImage: `url('${data.heroImage}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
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
