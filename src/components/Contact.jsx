
const Contact = () => {
  return (
    <section
      id="contact"
      className="px-6 md:px-12 lg:px-20 py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-400 font-medium mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">
            Let's Build Something{" "}
            <span className="text-blue-400">Together.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            I'm always open to new opportunities, collaborations,
            and meaningful conversations. Have a project in mind
            or just want to connect? Feel free to reach out.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div className="space-y-8">

            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                Let's Talk
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Whether you're a recruiter, developer, or someone
                interested in working together, I'd love to hear
                from you.
              </p>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 p-5 rounded-xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <span className="text-blue-400 text-xl">✉</span>
              </div>

              <div>
                <p className="text-gray-400 text-sm">Email Me</p>
                <a
                  href="mailto:boluwatobiloba05@gmail.com"
                  className="text-white hover:text-blue-400 transition-colors"
                >
                  boluwatobiloba05@gmail.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">
                Find Me Online
              </h4>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/devtbest"
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-lg border border-white/10 text-gray-300 hover:text-blue-400 hover:border-blue-400 transition-all duration-300 ease-out hover:-translate-y-1
                  active:scale-95"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/oluwatobiloba-babalola-528688392"
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-lg border border-white/10 text-gray-300 hover:text-blue-400 hover:border-blue-400 transition-all duration-300 ease-out hover:-translate-y-1
                  active:scale-95"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

          </div>

          {/* Contact Form - Visual Only */}
          <form
            aria-label="Contact form"
            onSubmit={(e) => e.preventDefault()}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-gray-300 text-sm mb-2"
              >
                Your Name
              </label>

              <input
                type="text"
                id="name"
                placeholder="Enter your name"
                required
                autoComplete="name"
                className="w-full bg-[#111827] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-blue-400 transition-colors 
                focus-visible:ring-2
                focus-visible:ring-blue-400
                focus-visible:border-blue-400"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-gray-300 text-sm mb-2"
              >
                Your Email
              </label>

              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                required
                autoComplete="email"
                className="w-full bg-[#111827] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-blue-400 transition-colors 
                focus-visible:ring-2
                focus-visible:ring-blue-400
                focus-visible:border-blue-400"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-gray-300 text-sm mb-2"
              >
                Subject
              </label>

              <input
                type="text"
                id="subject"
                placeholder="What is this about?"
                required
                className="w-full bg-[#111827] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-blue-400 transition-colors 
                focus-visible:ring-2
                focus-visible:ring-blue-400
                focus-visible:border-blue-400"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-gray-300 text-sm mb-2"
              >
                Message
              </label>

              <textarea
                id="message"
                rows="5"
                placeholder="Write your message..."
                required
                className="w-full bg-[#111827] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-blue-400 transition-colors resize-none
                focus-visible:ring-2
                focus-visible:ring-blue-400
                focus-visible:border-blue-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 ease-out hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-1 active:scale-95"
            >
              Send Message →
            </button>

            <p className="text-xs text-gray-400 text-center">
              Contact form functionality coming soon.
            </p>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
