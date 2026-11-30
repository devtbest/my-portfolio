import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Learning', href: '#learning' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#09090F]/80 backdrop-blur-lg border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-2xl font-bold tracking-tight">
          Dev<span className="text-blue-500">Tbest</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="inline-flex items-center rounded-md text-gray-400 hover:text-white transition-colors duration-300 text-sm focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-400
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#09090F]"
            >
              {link.name}
            </a>
          ))}

        </div>

        {/* Contact Button */}
        <a
          href="#contact"
          className="hidden md:inline-flex bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-blue-400
          focus-visible:ring-offset-2
          focus-visible:ring-offset-[#09090F]"
        >
          Let's Talk ↗
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl rounded-md
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-blue-400
          focus-visible:ring-offset-2
          focus-visible:ring-offset-[#09090F]"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-5 bg-[#09090F]">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center rounded-md
              text-gray-400 hover:text-white transition-colors
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-400
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#09090F]"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="text-blue-400 font-medium"
          >
            Let's Talk ↗
          </a>

        </div>
      )}

    </nav>
  )
}

export default Navbar