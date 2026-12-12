
import { useState } from 'react'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2">
          <span className="rounded-lg bg-blue-600 px-3 py-2 font-bold text-white">
            CN
          </span>

          <span className="text-xl font-bold text-slate-900">
            Campus<span className="text-blue-600">Notes</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="font-medium text-slate-600 hover:text-blue-600">
            Home
          </a>

          <a href="#resources" className="font-medium text-slate-600 hover:text-blue-600">
            Resources
          </a>

          <a href="#saved" className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700">
            Saved Notes
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="rounded-lg border border-slate-200 px-3 py-2 text-slate-700 md:hidden"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div id="mobile-menu" className="flex flex-col gap-4 border-t border-slate-200 px-6 py-4 md:hidden">

          <a href="#home" onClick={() => setIsMenuOpen(false)}>
            Home
          </a>

          <a href="#resources" onClick={() => setIsMenuOpen(false)}>
            Resources
          </a>

          <a href="#saved" onClick={() => setIsMenuOpen(false)}>
            Saved Notes
          </a>

        </div>
      )}
    </header>
  )
}

export default Navbar
