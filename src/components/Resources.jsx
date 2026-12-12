
import { useState } from 'react'
import ResourceCard from './ResourceCard'
import ResourceFilters from './ResourceFilters'
import resources from '../data/resources'

function Resources({ toggleBookmark,
  isBookmarked,
  onViewResource,
  selectedSubject,
  onSubjectChange, }){
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('')
  const [branch, setBranch] = useState('all')
  const [semester, setSemester] = useState('all')
  const [resourceType, setResourceType] = useState('all')

  const query = searchQuery.trim().toLowerCase()

  // Combined search and filtering logic
  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(query) ||
      resource.subject.toLowerCase().includes(query) ||
      resource.description.toLowerCase().includes(query)

    const matchesBranch =
      branch === 'all' || resource.branch === branch

    const matchesSemester =
      semester === 'all' || resource.semester === Number(semester)

    const matchesType =
  resourceType === 'all' || resource.type === resourceType

const matchesSubject =
  selectedSubject === 'all' ||
  resource.subject === selectedSubject

return (
  matchesSearch &&
  matchesBranch &&
  matchesSemester &&
  matchesType &&
  matchesSubject
)
  })

  // Reset dropdown filters
  function resetFilters() {
     setBranch('all')
  setSemester('all')
  setResourceType('all')
  onSubjectChange('all')
  }

  // Reset search and all filters
  function clearAll() {
    setSearchQuery('')
    resetFilters()
  }

  return (
    <section id="resources" className="scroll-mt-24 py-16">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Explore Resources
          </h2>

          <p className="mt-3 text-slate-600">
            Find study materials for your engineering subjects.
          </p>
        </div>

        {/* Search Input */}
        <div className="mb-6">
          <label
            htmlFor="resource-search"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Search Resources
          </label>

          <input
            id="resource-search"
            type="search"
            placeholder="Search subjects or resources..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-5 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Resource Filters */}
        <ResourceFilters
          branch={branch}
          setBranch={setBranch}
          semester={semester}
          setSemester={setSemester}
          resourceType={resourceType}
          setResourceType={setResourceType}
          onReset={resetFilters}
        />
        <div id="resource-results" className="scroll-mt-24" />
        
        {/* Active Subject Filter */}
{selectedSubject !== 'all' && (
  <div className="mb-6 flex flex-wrap items-center gap-3">

    <span className="text-sm font-medium text-slate-600">
      Active subject:
    </span>

    <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">

      <span>{selectedSubject}</span>

      <button
        type="button"
        onClick={() => onSubjectChange('all')}
        aria-label={`Remove ${selectedSubject} subject filter`}
        className="rounded-full p-1 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="m18 6-12 12M6 6l12 12" />
        </svg>
      </button>

    </div>
  </div>
)}

        {/* Resource Count */}
        <p
          aria-live="polite"
          className="mb-6 text-sm font-medium text-slate-500"
        >
          Showing {filteredResources.length} of {resources.length} resources
        </p>

        {/* Resource Grid */}
        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
  resource={resource}
  isSaved={isBookmarked(resource.id)}
  onToggleBookmark={toggleBookmark}
  onViewResource={onViewResource}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
            <h3 className="text-xl font-semibold text-slate-900">
              No resources found
            </h3>

            <p className="mt-2 text-slate-500">
              Try a different search keyword or filter combination.
            </p>

            <button
              type="button"
              onClick={clearAll}
              className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
            >
              Clear Search and Filters
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

export default Resources
