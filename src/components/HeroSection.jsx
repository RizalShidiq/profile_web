import Link from "next/link";

export default function HeroSection() {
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
            Hi, I’m Rizal Nur Afifuddin Shidiq, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#254632]">Web Developer</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
            I craft responsive websites where technology meets creativity. Building seamless digital experiences with clean code and modern design principles.
          </p>
          <div className="flex gap-4 mt-4">
            <a
              className="px-8 py-3 bg-primary text-[#112117] rounded-full font-bold hover:bg-opacity-90 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(54,226,123,0.3)]"
              href="#"
            >
              Download CV
            </a>
            <Link
              className="px-8 py-3 bg-transparent border border-[#254632] text-white rounded-full font-bold hover:border-primary hover:text-primary transition-colors"
              href="#contact"
            >
              Contact Me
            </Link>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-br from-primary to-[#112117] rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#254632] bg-surface-dark">
            <div
              className="w-full h-full bg-cover bg-center"
              title="Professional portrait of a web developer smiling in a studio setting"
              style={{ backgroundImage: "url(/img/1.jpg)" }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
