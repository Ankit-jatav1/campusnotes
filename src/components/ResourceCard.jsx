
function ResourceCard({ resource }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg">

      {/* Resource Type */}
      <div className="flex items-center justify-between">
        <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600">
          {resource.subject}
        </span>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {resource.type}
        </span>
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

      {/* Action Button */}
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
