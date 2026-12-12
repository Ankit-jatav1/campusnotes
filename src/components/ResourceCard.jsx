
function ResourceCard({
  resource,
  isSaved = false,
  onToggleBookmark,
}) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg">

      {/* Resource Type and Bookmark */}
      <div className="flex items-center justify-between gap-2">

        <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600">
          {resource.subject}
        </span>

        <div className="flex items-center gap-2">

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {resource.type}
          </span>

          {/* Bookmark Button */}
          <button
            type="button"
            onClick={() => onToggleBookmark(resource.id)}
            disabled={!onToggleBookmark}
            aria-label={`${isSaved ? 'Remove bookmark for' : 'Bookmark'} ${resource.title}`}
            aria-pressed={isSaved}
            title={isSaved ? 'Remove bookmark' : 'Save resource'}
            className={`rounded-lg p-2 transition-colors ${
              isSaved
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-400 hover:bg-slate-100 hover:text-blue-600'
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill={isSaved ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 4h12v17l-6-4-6 4z" />
            </svg>
          </button>

        </div>
      </div>

      {/* Resource Title */}
      <h3 className="mt-5 text-xl font-semibold text-slate-900">
        {resource.title}
      </h3>

      {/* Branch and Semester */}
      <p className="mt-2 text-sm text-slate-500">
        {resource.branch} · Semester {resource.semester}
      </p>

      {/* Description */}
      <p className="mb-6 mt-4 text-sm leading-relaxed text-slate-600">
        {resource.description}
      </p>

      {/* Resource Action */}
      <button
        type="button"
        disabled
        className="mt-auto w-full cursor-not-allowed rounded-lg bg-slate-100 px-4 py-3 font-medium text-slate-500"
      >
        Resource Coming Soon
      </button>

    </article>
  )
}

export default ResourceCard
