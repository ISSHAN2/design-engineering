# Local-first state store · JavaScript experiment

A small, dependency-free, testable state container for interactive prototypes. This is **new engineering work**, not a claim that it is the original Life OS or food-journal implementation.

It supports immutable reads, functional updates, subscriptions, versioned localStorage persistence and JSON import/export.

Run `npm test` using Node 20+.

## Limitations

The current import validation checks the envelope, not the product-specific schema. Before using this for health, financial or other sensitive data, add explicit schemas, privacy controls, storage failure handling, migrations and conflict resolution. `localStorage` is not a secure data store.
