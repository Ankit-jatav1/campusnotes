
function ResourceFilters({
  branch,
  setBranch,
  semester,
  setSemester,
  resourceType,
  setResourceType,
  onReset,
}) {
  const selectClass =
    'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

  return (
    <div className="mb-6">

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        {/* Branch Filter */}
        <div>
          <label
            htmlFor="branch"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Branch
          </label>

          <select
            id="branch"
            value={branch}
            onChange={(event) => setBranch(event.target.value)}
            className={selectClass}
          >
            <option value="all">All Branches</option>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
          </select>
        </div>

        {/* Semester Filter */}
        <div>
          <label
            htmlFor="semester"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Semester
          </label>

          <select
            id="semester"
            value={semester}
            onChange={(event) => setSemester(event.target.value)}
            className={selectClass}
          >
            <option value="all">All Semesters</option>

            {Array.from({ length: 8 }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                Semester {index + 1}
              </option>
            ))}
          </select>
        </div>

        {/* Resource Type Filter */}
        <div>
          <label
            htmlFor="resource-type"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Resource Type
          </label>

          <select
            id="resource-type"
            value={resourceType}
            onChange={(event) => setResourceType(event.target.value)}
            className={selectClass}
          >
            <option value="all">All Types</option>
            <option value="Notes">Notes</option>
            <option value="Practice Questions">Practice Questions</option>
          </select>
        </div>

      </div>

      {/* Reset Button */}
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onReset}
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          Reset Filters
        </button>
      </div>

    </div>
  )
}

export default ResourceFilters
