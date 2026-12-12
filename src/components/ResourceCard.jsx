
function ResourceCard({
   resource,
  isSaved = false,
  onToggleBookmark,
  onViewResource,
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
  onClick={() => onViewResource(resource)}
  disabled={!onViewResource}
  className="mt-auto flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
>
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
  >
    <path d="M12 7v14" />
    <path d="M3 18V5a2 2 0 0 1 2-2h2a5 5 0 0 1 5 5 5 5 0 0 1 5-5h2a2 2 0 0 1 2 2v13h-4a5 5 0 0 0-5 3 5 5 0 0 0-5-3H3z" />
  </svg>

  View Resource
      </button>

    </article>
  )
}

export default ResourceCard
