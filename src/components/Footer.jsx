
const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Browse Subjects', href: '#subjects' },
  { label: 'Explore Resources', href: '#resources' },
  { label: 'Saved Notes', href: '#saved' },
]

const studyMaterials = [
  'Engineering Notes',
  'Practice Questions',
  'Subject Resources',
]

const technologies = [
  'React',
  'Vite',
  'Tailwind CSS',
]

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Information */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-xl font-bold text-white"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-blue-400"
                aria-hidden="true"
              >
                <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
                <path d="M22 10v6" />
              </svg>

              CampusNotes
            </a>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              A centralized learning platform for engineering
              students to discover, organize and access
              academic resources.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation">
            <h2 className="mb-4 font-semibold text-white">
              Quick Links
            </h2>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-blue-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Study Materials */}
          <div>
            <h2 className="mb-4 font-semibold text-white">
              Study Materials
            </h2>

            <ul className="space-y-3">
              {studyMaterials.map((material) => (
                <li
                  key={material}
                  className="text-sm text-slate-400"
                >
                  {material}
                </li>
              ))}
            </ul>
          </div>

          {/* Project Information */}
          <div>
            <h2 className="mb-4 font-semibold text-white">
              Built for Students
            </h2>

            <p className="text-sm text-slate-400">
              Learn better. Stay organized.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-700 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">

          <p>
            © {currentYear} CampusNotes.
          </p>

          <p>
            Designed & developed by{' '}
            <span className="font-medium text-slate-200">
              Ankit Jatav
            </span>
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
