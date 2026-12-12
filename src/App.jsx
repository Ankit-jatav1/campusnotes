
import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Resources from './components/Resources'
import SavedResources from './components/SavedResources'
import ResourceViewer from './components/ResourceViewer'
import useBookmarks from './hooks/useBookmarks'

function App() {
  const {
    bookmarks,
    toggleBookmark,
    isBookmarked,
  } = useBookmarks()

  // Selected resource state
  const [selectedResource, setSelectedResource] = useState(null)

  // Open resource viewer
  function openResource(resource) {
    setSelectedResource(resource)
  }

  // Close resource viewer
  function closeResource() {
    setSelectedResource(null)
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <Navbar bookmarkCount={bookmarks.length} />

      <main>
        <Hero />

        <Resources
          toggleBookmark={toggleBookmark}
          isBookmarked={isBookmarked}
          onViewResource={openResource}
        />

        <SavedResources
          bookmarks={bookmarks}
          toggleBookmark={toggleBookmark}
          onViewResource={openResource}
        />
      </main>

      <ResourceViewer
        resource={selectedResource}
        onClose={closeResource}
      />

    </div>
  )
}

export default App
