
import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Resources from './components/Resources'
import SavedResources from './components/SavedResources'
import ResourceViewer from './components/ResourceViewer'
import useBookmarks from './hooks/useBookmarks'
import Subjects from './components/Subjects'
import Footer from './components/Footer'

function App() {
  const {
    bookmarks,
    toggleBookmark,
    isBookmarked,
  } = useBookmarks()

  // Selected resource state
  const [selectedResource, setSelectedResource] = useState(null)
  const [selectedSubject, setSelectedSubject] = useState('all')

  // Open resource viewer
  function openResource(resource) {
    setSelectedResource(resource)
  }

  // Close resource viewer
  function closeResource() {
    setSelectedResource(null)
  }
  // Select a subject
  function selectSubject(subject) {
    setSelectedSubject(subject)

    document.getElementById('resource-results')?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'instant'
      : 'smooth',
    block: 'start'
  })
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <Navbar bookmarkCount={bookmarks.length} />

      <main>
        <Hero />
        <Subjects onSelectSubject={selectSubject} />

        <Resources
          toggleBookmark={toggleBookmark}
          isBookmarked={isBookmarked}
          onViewResource={openResource}
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
        />

        <SavedResources
          bookmarks={bookmarks}
          toggleBookmark={toggleBookmark}
          onViewResource={openResource}
        />
      </main>
      <Footer />

      <ResourceViewer
        resource={selectedResource}
        onClose={closeResource}
      />

    </div>
  )
}

export default App
