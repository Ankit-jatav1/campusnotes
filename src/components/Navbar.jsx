
import { useState } from 'react'

function Navbar({ bookmarkCount = 0 }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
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

          <a
            href="#home"
            className="font-medium text-slate-600 hover:text-blue-600"
          >
            Home
          </a>

          <a
            href="#resources"
            className="font-medium text-slate-600 hover:text-blue-600"
          >
            Resources
          </a>

          <a
            href="#saved"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-blue-700"
          >
            Saved Notes

            {bookmarkCount > 0 && (
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-blue-600">
                {bookmarkCount}
              </span>
            )}
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((previous) => !previous)}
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
        <div
          id="mobile-menu"
          className="flex flex-col gap-4 border-t border-slate-200 px-6 py-4 md:hidden"
        >

          <a
            href="#home"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </a>

          <a
            href="#resources"
            onClick={() => setIsMenuOpen(false)}
          >
            Resources
          </a>

          <a
            href="#saved"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2 font-medium text-blue-600"
          >
            Saved Notes

            {bookmarkCount > 0 && (
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-bold text-white">
                {bookmarkCount}
              </span>
            )}
          </a>

        </div>
      )}

    </header>
  )
}

export default Navbar
