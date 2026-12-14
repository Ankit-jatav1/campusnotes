# CampusNotes

CampusNotes helps students find study materials by subject, preview notes, and save resources for revision. Students can download a copy for offline study or bookmark a resource to revisit it in the same browser.

Built by **Ankit Jatav** with React, Vite, and Tailwind CSS.

## Try it out

1. Choose a subject to narrow the resource list.
2. Enter a search term and apply filters together.
3. Open a resource to preview its content or download it.
4. Bookmark a resource, refresh the page, and open **Saved Notes** to check that the bookmark persists.

## Run locally

Install Node.js and npm, then open a terminal in the project directory and run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The resource catalog and study content are bundled with the app, so no separate API server is needed.

## Project structure

| Path | Responsibility |
| --- | --- |
| `src/App.jsx` | Composes the main application view |
| `src/components/Resources.jsx` and `ResourceFilters.jsx` | Display and filter the resource list |
| `src/components/Subjects.jsx` and `SubjectCard.jsx` | Support browsing by subject |
| `src/components/ResourceViewer.jsx` | Presents resource content and download options |
| `src/hooks/useBookmarks.js` | Manages bookmark state and persistence |
| `src/components/SavedResources.jsx` | Displays bookmarked resources |
| `src/data/resources.js` | Stores resource metadata |
| `src/data/resourceContent.js` | Stores the study material shown in the viewer |

## Verify a production build

```sh
npm run lint
npm run build
npm run preview
```

ESLint checks the source files. Vite writes the production build to `dist/` and serves it locally with the preview command.

A Lighthouse run against the local production preview scored **100/100** in Performance, Accessibility, Best Practices, and SEO. Results can vary by device, network, and hosting environment.

## Current limitations and next steps

Bookmarks are local to the browser. Clearing site data can remove them. The next priorities are automated tests for combined filters and bookmark persistence, followed by a Lighthouse check on the deployed site.
