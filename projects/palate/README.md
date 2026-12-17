# Palate — 150 things to taste

A browser-first personal food journal containing 150 dishes across 12 cuisine collections. Explore, filter and track dishes; give tasted dishes a rating and save personal remarks. No backend or account is required.

## Try it locally

From this directory, run:

```sh
python -m http.server 8080
```

Open http://localhost:8080. The original single-file prototype has been separated into `index.html`, `styles.css`, `catalog.js` and `app.js` so presentation, data and interactions are independently inspectable.

## Engineering details

- Local storage with defensive JSON parsing and explicit save failure feedback.
- Versioned JSON backup and restore; known dish IDs and rating/note validation.
- Cuisine, dietary, flavor, tasting and rated/unrated filtering.
- Lazy photo lookup with source links and a fallback when external providers decline requests.
- Responsive CSS, labelled native form controls, progress semantics and reduced-motion considerations.

## Scope

This is the existing project, with a public-catalog refactor. The 67 supplied embedded photographs are not redistributed in this version because their publication rights could not be confirmed. The catalog retains source links and Wikimedia lookup/fallback behavior. Photo completeness varies with external providers. No private journal progress is included.

Run `node --check app.js && node --check catalog.js` for syntax checks and `node catalog.test.cjs` for catalog invariant tests.

The revised interaction design separates Discover from My journal; cuisine drill-down, search, an accessible dish-detail dialog, compact progress and a surprise selection reduce the collection's cognitive load. The original browser progress format remains supported. In Settings, **Import your original photos** extracts the 67 previously embedded images from the original Palate.html to browser-local IndexedDB; the file is not uploaded or executed. Public photos remain source-linked and may be unavailable.

## Production build

Run `node build.cjs` then serve the generated `public/` directory. The 67 existing curated photos are decoded into individual files during build, rather than loading 17.6 MB of base64 scripts before the interface starts. Source-directory previews load only required photo chunks. The original files remain unchanged, and imported personal photos retain priority. External reference images for remaining dishes still depend on their source availability.
