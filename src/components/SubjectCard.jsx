
const subjectColors = {
  DBMS: 'bg-blue-50 text-blue-600',
  OS: 'bg-purple-50 text-purple-600',
  CN: 'bg-teal-50 text-teal-600',
  DSA: 'bg-orange-50 text-orange-600',
  OOP: 'bg-indigo-50 text-indigo-600',
  SE: 'bg-pink-50 text-pink-600',
  DE: 'bg-cyan-50 text-cyan-600',
  Mathematics: 'bg-green-50 text-green-600',
}

function SubjectCard({ subject, onSelectSubject }) {
  const colorClass =
    subjectColors[subject.shortName] ||
    'bg-slate-100 text-slate-600'

  return (
    <button
      type="button"
      onClick={() => onSelectSubject(subject.id)}
      disabled={!onSelectSubject}
      aria-label={`Browse ${subject.name} resources`}
      className="group flex h-full w-full flex-col rounded-xl border border-slate-200 bg-white p-6 text-left transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:cursor-default"
    >
      {/* Subject Icon */}
      <div className="flex w-full items-center justify-between">

        <div className={`rounded-xl p-3 ${colorClass}`}>
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        </div>

        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="text-slate-400 transition-colors group-hover:text-blue-600"
        >
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>

      </div>

      {/* Subject Information */}
      <h3 className="mt-5 text-lg font-bold text-slate-900">
        {subject.shortName}
      </h3>

      <p className="mb-5 mt-2 text-sm leading-relaxed text-slate-500">
        {subject.name}
      </p>

      {/* Resource Count */}
      <div className="mt-auto w-full border-t border-slate-100 pt-4">
        <span className="text-sm font-medium text-blue-600">
          {subject.resourceCount}{' '}
          {subject.resourceCount === 1 ? 'resource' : 'resources'} available
        </span>
      </div>

    </button>
  )
}

export default SubjectCard
