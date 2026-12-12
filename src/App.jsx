
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Resources from './components/Resources'
import SavedResources from './components/SavedResources'
import useBookmarks from './hooks/useBookmarks'

function App() {
  const {
    bookmarks,
    toggleBookmark,
    isBookmarked,
  } = useBookmarks()

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar bookmarkCount={bookmarks.length} />

      <main>
        <Hero />

        <Resources
          toggleBookmark={toggleBookmark}
          isBookmarked={isBookmarked}
        />

        <SavedResources
          bookmarks={bookmarks}
          toggleBookmark={toggleBookmark}
        />
      </main>
    </div>
  )
}

export default App
