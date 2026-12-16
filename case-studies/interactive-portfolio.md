# Interactive portfolio — motion as interface

**Live:** https://ishandesigns.framer.website/

The portfolio explores how motion can establish continuity and convey personality without making navigation slower or harder.

## Interaction work

- An SVG-led, space-themed introduction with layered movement and a skip control.
- Short transitions between pages to avoid abrupt context switches.
- Viewport-aware video playback and an infinite-loop visual reel.
- Responsive case-study layouts, light/dark parity and mobile behavior.
- Iterative refinements to contrast, timing, cropping and navigation affordances.

## Engineering considerations

- Honor `prefers-reduced-motion`; never make an intro mandatory.
- Ensure links and skip controls remain accessible by keyboard.
- Avoid autoplay audio; handle video loading and fallback states.
- Use transforms and opacity where practical; test layout shift and mobile performance.

The live portfolio is the reference implementation. Its Framer-exported/mirrored repositories should not be described as a clean, hand-authored source tree without verifying provenance.
