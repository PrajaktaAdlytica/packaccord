# Design QA — final review

Date: 27 November 2026. Approved direction: Carton Theatre (option 1).

## Visual comparison

Source: ../PackAccord-option-1-carton-theatre.png, 724 × 2172. Final implementation: qa/desktop-final.png, 1280 × 5459, captured at a 1280 × 720 CSS viewport. qa/comparison-final.jpg puts both images together at 724px width; qa/hero-comparison.jpg isolates the hero. Both were visually inspected together.

The implementation preserves the warm paper palette, oxblood editorial headings, carton-led hero, butter trace section, lilac comparison section, four object-led modules, dark reviewer chapter and evaluation kit. Cormorant Garamond and DM Sans provide the display/body pairing. Fonts are locally hosted. Artwork is original generated material; exact carton geometry and illustration lettering differ from the concept. Live evidence uses readable HTML with the supplied fixture.

Iteration 1 identified four P2 issues: rectangular backgrounds on cutout artwork, excessive section spacing, reviewer artwork intruding under copy, and a single carton where a family was intended. Iteration 2 resolved these with transparent assets, tighter spacing, complementary reviewer columns and six carton objects. Final comparison shows no remaining blocking P0–P2 visual issue within the frontend preview scope.

The implemented page intentionally includes protocol, FAQ and full navigation/footer content beyond the concept board. The board's storyboard strip is design notation, not product UI. The hero uses source/status badges instead of reproducing the exact ingredient-window composition. The reviewer details are accessible in the workbench rather than embedded in the folio image. Motion is scroll-linked image movement; a rigged 3D carton unfolding sequence is not implemented.

## Functional verification

- All 27 planned routes visited; expected page headings rendered.
- FR350 approved colza versus returned tournesol mismatch checked. Review requires a reason and records a simulated decision.
- DE700 missing approved localized source checked. It remains unresolved.
- Session history, reset and JSON download exercised. Downloaded payload inspected: fictional and release-disabled flags remain present.
- Request form validation, local draft confirmation and draft download exercised. No submission endpoint or authentication backend is connected.
- Mobile navigation, product page, workbench and form checked at 390 × 844. No horizontal document overflow observed.
- FAQ expansion, keyboard motion toggle and visible motion-off state checked.
- No browser console errors observed during the checks.
- npm run build passed. npm run test:sites passed (4 tests).
- Research report's relative file links checked; none missing. Local preview returns HTTP 200.

## Evidence and limits

See qa/mobile-final.png, qa/product-final.png, qa/workbench.png, qa/workbench-mobile.png and qa/form-mobile.png. This is a functional frontend concept preview, not validation of real packaging decisions, legal compliance, production authentication or backend persistence. No public deployment or custom domain has been configured. No formal WCAG conformance audit or cross-browser certification is claimed.

Final result: passed for local frontend preview.

## Requested refinement — 27 November 2026

The user requested researched navigation/footer redesign, stronger hover effects, icons and an animated explanation of AI assistance. These approved changes supersede those parts of the original concept board. See REFINEMENT-RESEARCH.md and qa/refinement/ for evidence.

The refined production build passes. Desktop product and resource menus, mobile disclosures, Escape focus return, outside dismissal, anchor clearance, case selection, replay/pause/completion, manual motion-off stages, footer links and narrow reflow were checked. Phone widths 390px and 320px have no horizontal document overflow. Tablet navigation at 1024px works. Production browser console errors: none observed. npm run build and all four hosting tests pass.

A temporary development hot-reload error caused by an unavailable icon export was fixed. Final QA used a fresh production preview. Hover-open menus now remain open on the first pointer click; reduced-motion manual steps remain usable. AI behavior is scripted and labeled, with no invented performance claims.

Refinement result: passed for local frontend preview.

## Outcome and motion refinement — 27 November 2026

Approved-source note and proof comparison now remain upright. The FAQ uses a peach paper background, a small release-history illustration and expandable cream cards. A new review-handoff section follows AI assistance, showing two fictional cases, two findings, two suggested follow-ups and zero release approvals. Its animated two-segment chart is a count of fixture exceptions, not a measured accuracy or time-saving claim. Case selection changes the source, action, unresolved state and workbench destination.

Added scroll-linked hero depth, an assembling review packet, animated connecting lines and chart segments, staggered entrances, FAQ illustration parallax and reading progress. Evidence panels stay stationary. Motion-off restores the complete static presentation; system reduced-motion is respected. This remains 2D motion rather than a rigged 3D scene.

Browser QA on the updated development preview: 1280, 663, 390 and 320 CSS pixel widths; no horizontal document overflow. Source/compare computed transforms are none. French and German handoff selection, FAQ keyboard expansion, completed chart values, scroll progress, and motion-off cleanup checked. No browser console errors observed. Screenshots: qa/outcome/results-desktop.png, results-mobile.png, faq-663.png and faq-mobile.png. Production build passes.

All four preserved hosting tests also pass after this refinement.

## Final logo / GitHub handoff QA

Validated all 13 SVG documents as XML; all public assets returned HTTP 200 from the production preview, including SVG content types. Header, comparison and footer images resolve to the new vector mark. Mobile 390px menu opens and closes, with no horizontal overflow. New SVG favicon is linked, with regenerated 32px PNG and 180px touch fallback. Production build and four hosting tests pass. Earlier route/workbench/form QA remains applicable; no backend was added. Vite reports a non-blocking approximately 500kB JavaScript chunk warning. Deployment instructions are in DEPLOYMENT.md.
