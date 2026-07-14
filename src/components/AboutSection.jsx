export default function AboutSection() {
  return (
    <section className="py-20 px-6 bg-surface-dark/30" id="about">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden h-96 w-full">
            <div
              className="w-full h-full bg-cover bg-center transition-transform hover:scale-105 duration-700"
              title="Abstract code on a computer screen representing web development"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDctr6jjJNqOyw2s53e8IM9hfGLjhM0XIVmpzQ0E_dWfTkrbkoydVVzbeSkWJ7eiZ4BYltboa37_1BqPWGg0wIqBO6mNZ0KyTDU0smgM1Y8ptAZM-kRaavaizxBkLZVbaBWEvb6XGnp25m_mbQidvoUL37-YOVE0rwlu3soydfGw2ytGEuldTiErRgX-y3C0LrqlfRAJ2AMYvs4e_fNEGi3vBV_OsHx7_-Mm7-HuhKl0_g5JwUs5wDx3tfINxIXIBpAdbIs2VZs6Zcy')" }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#112117] to-transparent opacity-60"></div>
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="text-primary font-bold text-sm uppercase tracking-widest">About Me</h3>
            <h2 className="text-3xl font-bold text-white">Who I Am</h2>
            <p className="text-gray-400 leading-relaxed">
              I am a passionate web developer with 5 years of experience creating seamless user interfaces. My journey began with a curiosity for how things work on the internet, which quickly turned into a career obsession.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I specialize in front-end development but love diving into back-end logic. When I'm not coding, I'm exploring new design trends or hiking in the mountains.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-xl">cake</span>
                </div>
                <div>
                  <p className="text-gray-500 text-xs uppercase font-medium">Age</p>
                  <p className="text-white font-medium">24 Years Old</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-xl">location_on</span>
                </div>
                <div>
                  <p className="text-gray-500 text-xs uppercase font-medium">Location</p>
                  <p className="text-white font-medium">Depok, Indonesia</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-xl">mail</span>
                </div>
                <div>
                  <p className="text-gray-500 text-xs uppercase font-medium">Email</p>
                  <p className="text-white font-medium">rzl.nas247@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
