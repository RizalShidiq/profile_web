export default function ContactSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" id="contact">
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="max-w-5xl mx-auto">
        <div className="bg-surface-dark rounded-3xl p-8 md:p-12 border border-[#254632]">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="text-primary font-bold text-sm uppercase tracking-widest mb-2">Get In Touch</h3>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Let's Work Together</h2>
                <p className="text-gray-400 mb-8">
                  Have a project in mind or just want to say hi? Feel free to send me a message. I'm currently open to new opportunities.
                </p>
                <div className="space-y-4">
                  <a className="flex items-center gap-4 text-white hover:text-primary transition-colors group" href="mailto:rzl.nas247@gmail.com">
                    <div className="w-10 h-10 rounded-full bg-[#112117] flex items-center justify-center border border-[#254632] group-hover:border-primary">
                      <span className="material-symbols-outlined text-lg">mail</span>
                    </div>
                    <span className="font-medium">rzl.nas247@gmail.com</span>
                  </a>
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-10 h-10 rounded-full bg-[#112117] flex items-center justify-center border border-[#254632]">
                      <span className="material-symbols-outlined text-lg">location_on</span>
                    </div>
                    <span className="font-medium">Jakarta, Indonesia</span>
                  </div>
                </div>
              </div>
              <div className="mt-12">
                <p className="text-gray-500 text-sm mb-4">Connect with me</p>
                <div className="flex gap-4">
                  <a className="w-10 h-10 rounded-full bg-[#112117] border border-[#254632] flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary hover:border-primary hover:text-[#112117] transition-all" href="#">
                    <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path>
                    </svg>
                  </a>
                  <a className="w-10 h-10 rounded-full bg-[#112117] border border-[#254632] flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary hover:border-primary hover:text-[#112117] transition-all" href="#">
                    <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <form action="#" className="space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div className="col-span-2 md:col-span-1">
                  <label className="block text-sm font-medium text-gray-400 mb-2" htmlFor="name">Your Name</label>
                  <input className="w-full px-4 py-3 bg-[#112117] border border-[#254632] rounded-full focus:ring-2 focus:ring-primary focus:border-transparent text-white outline-none transition-shadow" id="name" placeholder="John Doe" type="text" />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="block text-sm font-medium text-gray-400 mb-2" htmlFor="email">Email Address</label>
                  <input className="w-full px-4 py-3 bg-[#112117] border border-[#254632] rounded-full focus:ring-2 focus:ring-primary focus:border-transparent text-white outline-none transition-shadow" id="email" placeholder="john@example.com" type="email" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2" htmlFor="subject">Subject</label>
                <input className="w-full px-4 py-3 bg-[#112117] border border-[#254632] rounded-full focus:ring-2 focus:ring-primary focus:border-transparent text-white outline-none transition-shadow" id="subject" placeholder="Project Inquiry" type="text" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2" htmlFor="message">Message</label>
                <textarea className="w-full px-4 py-3 bg-[#112117] border border-[#254632] rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent text-white outline-none transition-shadow" id="message" placeholder="Tell me about your project..." rows="4"></textarea>
              </div>
              <button className="w-full py-3.5 bg-primary text-[#112117] font-bold rounded-full hover:bg-opacity-90 transition-transform hover:scale-[1.02] shadow-lg shadow-primary/20" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
