
import { useState, useEffect } from 'react'

const STORAGE_KEY = 'campusnotes-bookmarks'

function useBookmarks() {
  // Load previously saved bookmarks
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const storedBookmarks = localStorage.getItem(STORAGE_KEY)

      const parsedBookmarks = storedBookmarks
        ? JSON.parse(storedBookmarks)
        : []

      return Array.isArray(parsedBookmarks)
        ? parsedBookmarks
        : []
    } catch {
      return []
    }
  })

  // Save bookmarks whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(bookmarks)
      )
    } catch (error) {
      console.error('Failed to save bookmarks:', error)
    }
  }, [bookmarks])

  // Add or remove a bookmark
  function toggleBookmark(resourceId) {
    setBookmarks((previousBookmarks) =>
      previousBookmarks.includes(resourceId)
        ? previousBookmarks.filter((id) => id !== resourceId)
        : [...previousBookmarks, resourceId]
    )
  }

  // Check whether a resource is bookmarked
  function isBookmarked(resourceId) {
    return bookmarks.includes(resourceId)
  }

  return {
    bookmarks,
    toggleBookmark,
    isBookmarked,
  }
}

export default useBookmarks
