
import ResourceCard from './ResourceCard'
import resources from '../data/resources'

function SavedResources({
   bookmarks,
  toggleBookmark,
  onViewResource,
}) {

  // Get only bookmarked resources
  const savedResources = resources.filter((resource) =>
    bookmarks.includes(resource.id)
  )

  return (
    <section
      id="saved"
      className="scroll-mt-24 border-t border-slate-200 bg-slate-100 py-16"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Saved Notes
          </h2>

          <p className="mt-3 text-slate-600">
            Access your bookmarked study resources in one place.
          </p>
        </div>

        {/* Saved Resource Count */}
        <p
          aria-live="polite"
          className="mb-6 text-sm font-medium text-slate-600"
        >
          {savedResources.length} saved resources
        </p>

        {/* Saved Resource Grid */}
        {savedResources.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {savedResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                isSaved={true}
                onToggleBookmark={toggleBookmark}
               onViewResource={onViewResource}
              />
            ))}

          </div>
        ) : (

          /* Empty State */
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mx-auto mb-4 text-slate-400"
              aria-hidden="true"
            >
              <path d="M6 4h12v17l-6-4-6 4z" />
            </svg>

            <h3 className="text-xl font-semibold text-slate-900">
              No saved resources yet
            </h3>

            <p className="mt-2 text-slate-500">
              Bookmark your favorite resources to access them here.
            </p>

            <a
              href="#resources"
              className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-blue-700"
            >
              Explore Resources
            </a>

          </div>
        )}

      </div>
    </section>
  )
}

export default SavedResources
