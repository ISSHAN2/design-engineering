# Life OS — a connected personal operating system

**Status:** Original application source recovered in a separate private repository. [Live Vercel frontend](https://life-os-design-preview-rho.vercel.app/) · [Original hosted application](https://life-os-personal-workspace.ishan2407myself.chatgpt.site). Vercel is a frontend preview; original account and data services are not included.

## Problem

Goals, routines, health, finances, relationships and journaling are typically isolated tools. Life OS explores what happens when these are treated as connected parts of the same person's life rather than separate dashboards.

## Product architecture

- **My Day:** time-grid planning and diary-like reflection.
- **Goals:** a spatial canvas of connected goal nodes, dependencies and suggested next steps. Example: a solo trip branches into activities and accommodation.
- **Body & Mind:** health and fitness interpretation with source-aware insights and visual comparisons.
- **People:** relationship and network context.
- **Money:** financial context alongside other priorities.
- **Timeline / memory:** longitudinal events and reflections.
- **AI companion:** cross-module assistance grounded in the user's own context, with clear source attribution.

## Interaction and engineering questions

1. **Graph editing:** node creation, selection, pan/zoom, linking, undo/redo, keyboard navigation, and persistence.
2. **Shared state:** changes to a goal should inform scheduling without silently rewriting the user's day.
3. **Privacy boundaries:** personal health, financial and relationship data need explicit permissions and understandable retention.
4. **Responsive architecture:** a spatial desktop canvas needs a deliberate mobile alternative rather than shrinking the entire board.
5. **Explainable suggestions:** distinguish user-authored nodes from generated recommendations and show why a connection was proposed.

## Proposed implementation direction

A typed domain model, explicit interaction state, local-first persistence for the prototype, and a modular interface architecture. These are *proposed engineering choices*, not claims about the original codebase.

## Next evidence to add

- Public-safe source export and independently verified runnable setup.
- Recorded interaction flows and responsive states.
- Architecture diagram, state transitions and test cases.
- Specific implementation contributions and tradeoffs.

This document records the design work without representing unverified code as shipped software.
