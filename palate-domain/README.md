# Palate · journal domain

A small TypeScript extraction of the **150 Things to Taste** browser project.

The original application is a single HTML file with a substantial embedded photo collection. This module deliberately isolates the parts that should not depend on the DOM: filtering, progress, rating, and backup validation.

**This is an extraction/refactor in progress, not a claim that the original UI has already been migrated.**

## Run

```sh
npm install
npm test
npm run typecheck
```

## Design decisions

- Immutable updates keep UI rendering predictable.
- Backup imports validate IDs and field values before replacing local state.
- Ratings are distinct from tasting status.
- Pure functions are straightforward to test and can support a future React or vanilla JS interface.
- The v3 backup schema is a **new proposed format**, not backwards compatible with the original HTML app's v1/v2 backups. A migration adapter is required before wiring this into the original UI.

[Project context](../../case-studies/150-things-to-taste.md)
