# Product redesign — Palate & Fieldwork

## Research and product decisions

Reviewed the visual examples and case-study descriptions below. These are inspiration for interaction patterns, not interface templates or assets. The implementation is original, and no user testing is claimed.

- [Foodiscover — Dish Details](https://dribbble.com/shots/3077871-Foodiscover-Dish-Details): moving from a full-screen dish into its details suggested a photo-first drawer preserving browsing context.
- [Food App Design Concept](https://dribbble.com/shots/24402418-Food-App-Design-Concept): selective use of neutral surfaces lets food photography carry the visual identity.
- [FLAVA](https://www.behance.net/gallery/232050257/FLAVA-culinary-social-media-app): detail actions alongside food imagery. Palate deliberately does **not** use the reference's collections because the entire catalog is already a tasting list.
- [TasteTrip](https://www.behance.net/gallery/236016915/TASTE-TRIP-UXUI-Mobile-App-Design): relevant filtering and a clear discovery journey; Palate uses cuisine, diet, craving and completion, rather than restaurant/location features.
- [Contiyo Calendar](https://dribbble.com/shots/24325348-Contiyo-Calendar): content status, review context, and an action-specific workspace. Fieldwork uses a draft pipeline rather than implying publishing/scheduling integration.
- [Social Media Management Dashboard](https://www.behance.net/gallery/232992193/Social-Media-Management-Dashboard): separate reporting and content operations in a clear navigation model.

## Problem / plan / implementation

Palate: the job is to discover a dish, mark it tasted, and record what made the experience memorable. A second wishlist duplicates the purpose and photo rejection interrupts discovery. Replace both with the tasting action; show progress and cuisine completion; keep a responsive, horizontally scrollable cuisine selector and compact cards; provide reversible tasting actions and a detail drawer where ratings/remarks are optional and can be logged together. Respect reduced motion; keep original photo attribution and lazy loading, and restore display eligibility for previously hidden photos without discarding existing journal data.

Fieldwork: the job is to take evidence from observed posts and make content that can be reviewed. Long creator forms and job histories should not dominate the default studio. Put the actual draft pipeline first, offer board/list switches, expose status counts and searchable entries, show the creator on request, surface source-linked topic suggestions, and retain the live caption review. Replace decorative trend artwork with a real ratio from the dataset. Make the public sample's limits clear. No social publishing or media-generation API is added.

## Acceptance checks

- Palate has no bookmark, wishlist, or hide-photo controls; existing notes/ratings load; a single draw shows photo, dish, dietary/craving tags and tasting control. Log, rate, note, undo, filtering, keyboard navigation, and responsive layouts are tested independently where possible.
- Fieldwork's board and list are derived from the same owner data/state; count, filtering, draft actions, source links, and caption review are consistent. Sample only generates deterministic captions; local app retains the original media-generation and research paths.
- Both respect prefers-reduced-motion, maintain explicit attribution and avoid fake analytics. Life OS is excluded from this redesign.
