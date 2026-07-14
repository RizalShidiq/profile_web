import { client } from "@/sanity/client";

export default async function AboutSection() {
  let profile = null;
  try {
    profile = await client.fetch(
      `*[_type == "profile"][0]{ 
        "aboutImage": aboutImage.asset->url, 
        aboutDescription1, 
        aboutDescription2 
      }`
    );
  } catch (error) {
    console.error("Sanity fetch error:", error.message);
  }

  const data = {
    aboutImage: profile?.aboutImage || "https://lh3.googleusercontent.com/aida-public/AB6AXuDctr6jjJNqOyw2s53e8IM9hfGLjhM0XIVmpzQ0E_dWfTkrbkoydVVzbeSkWJ7eiZ4BYltboa37_1BqPWGg0wIqBO6mNZ0KyTDU0smgM1Y8ptAZM-kRaavaizxBkLZVbaBWEvb6XGnp25m_mbQidvoUL37-YOVE0rwlu3soydfGw2ytGEuldTiErRgX-y3C0LrqlfRAJ2AMYvs4e_fNEGi3vBV_OsHx7_-Mm7-HuhKl0_g5JwUs5wDx3tfINxIXIBpAdbIs2VZs6Zcy",
    aboutDescription1: profile?.aboutDescription1 || "I am a passionate web developer with 5 years of experience creating seamless user interfaces. My journey began with a curiosity for how things work on the internet, which quickly turned into a career obsession.",
    aboutDescription2: profile?.aboutDescription2 || "I specialize in front-end development but love diving into back-end logic. When I'm not coding, I'm exploring new design trends or hiking in the mountains."
  };

  return (
    <section className="py-20 px-6 relative" id="about">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden h-96 w-full">
            <div
              className="w-full h-full bg-cover bg-center transition-transform hover:scale-105 duration-700"
              title="Abstract code"
              style={{ backgroundImage: `url('${data.aboutImage}')` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent opacity-60"></div>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white relative pb-4 mb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-20 after:h-1 after:bg-primary-gradient after:rounded-full">About Me</h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              {data.aboutDescription1}
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              {data.aboutDescription2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
