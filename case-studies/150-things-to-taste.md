# 150 Things to Taste — interactive food journal

**Status:** An existing browser-based HTML application was located in prior project files; source import and verification are pending.

## What it does

A curated collection of 150 dishes with cuisine navigation, search, dietary/flavor filtering, tasting status, progress tracking, star ratings, notes and locally saved state. Later iterations include rated/unrated filters, a journal summary, JSON backup/restore and offline embedded imagery.

## Design and implementation decisions

- A visual card catalog makes browsing feel like discovering food, rather than filling in a spreadsheet.
- Filtering and search reduce the cost of finding a dish across a large collection.
- The product distinguishes **not tasted**, **tasted but unrated**, and **rated**.
- Browser persistence supports casual repeated use without account creation.
- Export/import provides user-controlled portability.

## Engineering improvements to make when importing

- Separate the 150-dish data from rendering and persistence logic.
- Add schema validation and versioned import/export.
- Check keyboard navigation, image descriptions and focus states.
- Test storage failures, corrupted imports and mobile layouts.
- Optimize images and avoid shipping giant base64 assets in the application shell.

The original source should be imported rather than recreated from screenshots. Language claims will follow the actual implementation.
