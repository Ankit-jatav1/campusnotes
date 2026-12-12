
import { useEffect, useRef } from 'react'
import resourceContent from '../data/resourceContent'

function ResourceViewer({ resource, onClose }) {
  const dialogRef = useRef(null)

  const material = resource
    ? resourceContent[resource.id]
    : null


  // Download academic material as a text file
  function downloadResource() {
    if (!resource || !material) return

    const header = [
      'CampusNotes',
      resource.title,
      `${resource.branch} | Semester ${resource.semester}`,
      `Resource Type: ${resource.type}`,
      '',
      '----------------------------------------',
      '',
    ].join('\n')

    const body = material.sections
      .map((section) =>
        [
          section.heading,
          '',
          section.content,
          section.code || '',
        ].join('\n')
      )
      .join('\n\n')

    const fileContent = `${header}${body}`

    const blob = new Blob([fileContent], {
      type: 'text/plain;charset=utf-8',
    })

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')

    const fileName = resource.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    link.href = url
    link.download = `campusnotes-${fileName}.txt`

    document.body.appendChild(link)
    link.click()
    link.remove()

    // Release the temporary object URL
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }


  // Open or close the dialog
  useEffect(() => {
    const dialog = dialogRef.current

    if (resource && !dialog.open) {
      dialog.showModal()
    } else if (!resource && dialog.open) {
      dialog.close()
    }
  }, [resource])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="resource-viewer-title"
      className="m-auto max-h-[85vh] w-[92%] max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-900/60"
    >
      {resource && (
        <>
          {/* Modal Header */}
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white p-6">

            <div>
              <span className="rounded-lg bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-600">
                {resource.subject}
              </span>

              <h2
                id="resource-viewer-title"
                className="mt-3 text-2xl font-bold text-slate-900"
              >
                {resource.title}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {resource.branch} · Semester {resource.semester} · {resource.type}
              </p>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resource viewer"
              className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

          </div>

          {/* Academic Content */}
          <div className="space-y-8 p-6">

            {material ? (
              material.sections.map((section, index) => (
                <section key={index}>

                  <h3 className="mb-3 text-lg font-semibold text-slate-900">
                    {section.heading}
                  </h3>

                  <p className="leading-relaxed text-slate-600">
                    {section.content}
                  </p>

                  {/* Optional Code Example */}
                  {section.code && (
                    <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm leading-relaxed text-blue-200">
                      <code>{section.code}</code>
                    </pre>
                  )}

                </section>
              ))
            ) : (
              <p className="py-10 text-center text-slate-500">
                Study material is currently unavailable.
              </p>
            )}

          </div>

          {/* Modal Footer */}
          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 bg-slate-50 p-6">

  <button
    type="button"
    onClick={onClose}
    className="rounded-lg bg-slate-200 px-5 py-3 font-medium text-slate-700 transition-colors hover:bg-slate-300"
  >
    Close Resource
  </button>

  <button
    type="button"
    onClick={downloadResource}
    disabled={!material}
    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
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
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
    </svg>

    Download Resource
  </button>

</div>
        </>
      )}
    </dialog>
  )
}

export default ResourceViewer
