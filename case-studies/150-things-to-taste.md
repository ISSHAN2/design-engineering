# 150 Things to Taste — interactive food journal

**Status:** The original 150-dish application has been recovered, modularized and published. [Live app](https://palate-tasting-journal.vercel.app/) · [Actual source](../projects/palate/). Embedded photographs with unverified reuse rights were omitted; credited remote images and graceful fallbacks remain.

## What it does

A curated collection of 150 dishes with cuisine navigation, search, dietary/flavor filtering, tasting status, progress tracking, star ratings, notes and locally saved state. Later iterations include rated/unrated filters, a journal summary, JSON backup/restore and offline embedded imagery.

## Design and implementation decisions

- A visual card catalog makes browsing feel like discovering food, rather than filling in a spreadsheet.
- Filtering and search reduce the cost of finding a dish across a large collection.
- The product distinguishes **not tasted**, **tasted but unrated**, and **rated**.
- Browser persistence supports casual repeated use without account creation.
- Export/import provides user-controlled portability.

## Engineering follow-up

- Catalog, rendering logic and styles are now separate files; catalog integrity tests cover all 150 dishes.
- Add schema validation and versioned import/export.
- Check keyboard navigation, image descriptions and focus states.
- Test storage failures, corrupted imports and mobile layouts.
- Optimize images and avoid shipping giant base64 assets in the application shell.

This is the original application’s HTML, CSS and JavaScript, not a reconstruction from screenshots.
