export default function ContactSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" id="contact">
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="section-title-design mb-6">Let&apos;s Work Together</h2>
        <p className="text-gray-400 mb-12 max-w-2xl mx-auto text-lg">
          I&apos;m currently open to new opportunities. Whether you have a project proposal or just want to say hi, feel free to connect with me!
        </p>

        <div className="grid sm:grid-cols-3 gap-6">
          {/* Email Card */}
          <a
            href="mailto:rzl.nas247@gmail.com"
            className="glass-card flex flex-col items-center gap-4 group hover:bg-primary-gradient hover:border-transparent"
          >
            <div className="text-4xl mb-2">📧</div>
            <div>
              <h4 className="text-white font-bold mb-1">Email</h4>
              <p className="text-gray-400 text-sm group-hover:text-gray-300">rzl.nas247@gmail.com</p>
            </div>
          </a>

          {/* GitHub Card */}
          <a
            href="https://github.com/RizalShidiq"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card flex flex-col items-center gap-4 group hover:bg-primary-gradient hover:border-transparent"
          >
            <div className="text-4xl mb-2">👨‍💻</div>
            <div>
              <h4 className="text-white font-bold mb-1">GitHub</h4>
              <p className="text-gray-400 text-sm group-hover:text-gray-300">RizalShidiq</p>
            </div>
          </a>

          {/* LinkedIn Card */}
          <a
            href="https://www.linkedin.com/in/rizal-shidiq/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card flex flex-col items-center gap-4 group hover:bg-primary-gradient hover:border-transparent"
          >
            <div className="text-4xl mb-2">💼</div>
            <div>
              <h4 className="text-white font-bold mb-1">LinkedIn</h4>
              <p className="text-gray-400 text-sm group-hover:text-gray-300">Let&apos;s connect!</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
