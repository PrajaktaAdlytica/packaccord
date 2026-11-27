# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## PackAccord refinement preferences — 27 November 2026

Keep the chosen Carton Theatre identity. Use polished, purposeful hover states; a descriptive icon-led navigation and a complete, editorial footer. Explain the proposed AI contribution through interactive evidence comparison and honest fixture counts. Use consistent Phosphor icons in navigation, footer, buttons and cards. Preserve keyboard/touch operation and reduced-motion states. AI demonstrations must be clearly simulated until a live service exists.

## Evidence and motion feedback — 27 November 2026

Keep the approved-source note and proof comparison panel straight at every breakpoint; do not rotate readable evidence. Give the FAQ a warm material background and clearly separated answer cards. Place an outcome section after AI assistance, explaining source context, suggested next actions and reviewer handoff through interactive fictional cases. Cinematic scroll motion should emphasize artwork, chart construction and section entrances, with motion-off and reduced-motion alternatives preserving all content.

User prefers the existing three-panel cardboard-fold logo over the proposed monograms. Retain it; future concepts should refine carton folds and its existing silhouette. Reveal content from left, right, top and bottom on both downward and upward scrolling. Preserve upright evidence and motion-off access.
