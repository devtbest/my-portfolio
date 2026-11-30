
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Learning', href: '#learning' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-white/10 px-6 md:px-12 lg:px-20 py-10">
      <div className="max-w-7xl mx-auto">

        {/* Footer Top */}
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-10">

          {/* Developer Identity */}
          <div className="max-w-sm">
            <a
              href="#home"
              className="text-2xl font-bold text-white"
            >
              Dev<span className="text-blue-400">Tbest.</span>
            </a>

            <p className="text-gray-400 text-sm leading-relaxed mt-4">
              Aspiring Software Developer focused on frontend
              development, building responsive experiences and
              continuously growing through learning and building.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-10 gap-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 text-sm hover:text-blue-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Connect With Me
            </h3>

            <div className="flex gap-4">
              <a
                href="https://github.com/devtbest"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 text-sm hover:text-blue-400 transition-colors"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/oluwatobiloba-babalola-528688392"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 text-sm hover:text-blue-400 transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-sm text-center">
            © {currentYear} DevTbest. All rights reserved.
          </p>

          <p className="text-gray-400 text-sm">
            Built with React & Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
