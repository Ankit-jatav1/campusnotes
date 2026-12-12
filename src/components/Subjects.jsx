import SubjectCard from './SubjectCard'
import resources from '../data/resources'

function Subjects({onSelectSubject}) {
  // Group resources by subject
  const groupedSubjects = resources.reduce((accumulator, resource) => {
    const subject = resource.subject

    if (!accumulator[subject]) {
      accumulator[subject] = {
        id: subject,
        name: resource.title,
        shortName: subject,
        resourceCount: 0,
      }
    }

    accumulator[subject].resourceCount += 1

    return accumulator
  }, {})

  // Convert grouped object into an array
  const subjects = Object.values(groupedSubjects)

  return (
    <section id="subjects" className="scroll-mt-24 py-16">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-10">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Browse by Subject
          </h2>

          <p className="mt-3 text-slate-600">
            Explore study materials organized by engineering subjects.
          </p>
        </div>

        <p className="mb-6 text-sm font-medium text-slate-500">
          {subjects.length} subjects available
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {subjects.map((subject) => (
             <SubjectCard
             key={subject.id}
             subject={subject}
             onSelectSubject={onSelectSubject}
             />
          ))}

        </div>

      </div>
    </section>
  )
}

export default Subjects
