
function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-24 bg-gradient-to-b from-blue-50 to-slate-50"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 text-center md:py-28">

        {/* Category Badge */}
        <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
          Built for engineering students
        </span>

        {/* Main Heading */}
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-7xl">
          Study smarter.
          <span className="block text-blue-600">
            Learn together.
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
          Discover subject-wise notes, previous-year question papers
          and academic resources. Everything you need for your
          engineering journey, all in one place.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

          <a
            href="#resources"
            className="rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Explore Resources →
          </a>

          <a
            href="#subjects"
            className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600"
          >
            Browse Subjects
          </a>

        </div>

        {/* Resource Categories */}
        <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t border-slate-200 pt-8">

          <div>
            <p className="text-2xl font-bold text-blue-600">
              Notes
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Study Materials
            </p>
          </div>

          <div>
            <p className="text-2xl font-bold text-blue-600">
              Practice Questions
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Question Papers
            </p>
          </div>

          <div>
            <p className="text-2xl font-bold text-blue-600">
              Subjects
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Engineering
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
