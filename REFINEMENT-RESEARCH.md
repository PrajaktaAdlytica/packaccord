# PackAccord navigation, footer, icons and AI visualization

Research and implementation: 27 November 2026. Research provider: configured Perplexity MCP, high research preset. Only the primary sources below inform the implementation; unrelated search results were excluded.

## Sources and decisions

| Primary reference | Evidence used | PackAccord decision |
| --- | --- | --- |
| [Stripe product directory](https://stripe.com/products) | Product groups include explanations of the job each product does. | Product menu includes four named modules, short descriptions and an explicit platform overview. Actual PackAccord destinations and copy are retained. |
| [Stripe homepage](https://stripe.com/) | Multiple next steps accommodate different commercial needs. | Footer gives visitors a conversation path and a fictional demo path, followed by a complete directory. The oxblood editorial composition is an original PackAccord design. |
| [W3C disclosure navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) | Buttons disclose navigation links; expanded state is communicated; application menu roles are unnecessary. | Native disclosure buttons, aria-expanded, click/keyboard/touch support, Escape returning focus, outside-pointer and focus-leave dismissal. Mobile uses scrollable disclosures. |
| [W3C hover/focus content](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) | Additional content must remain reachable and dismissible. | Connected menu panel, short pointer grace period, explicit click controls and Escape. Hover is optional, never the only route to content. |
| [Phosphor React](https://github.com/phosphor-icons/react) | Consistent icon weights, currentColor, sizing and React components. | Regular-weight icon family, usually 16–24px. Text remains the label; decorative glyphs are aria-hidden. FileMagnifyingGlass = ProofMap, globe = market rules, stack = artwork variants, history arrow = release history. Navigation and footer use the same mapping. |
| [Carbon motion](https://carbondesignsystem.com/guidelines/motion/overview/) | Productive motion should explain state changes and preserve a static equivalent. | Short 150–180ms hover/focus transitions, restrained arrow movement and card elevation. Longer motion is reserved for the explicit comparison replay. |
| [W3C reduced-motion technique](https://www.w3.org/WAI/WCAG22/Techniques/css/C39) | Respect the system preference for reduced motion. | CSS motion is suppressed, replay resolves to the result, manual stages remain available. Footer motion preference persists locally. No compliance certification is claimed. |
| [Linear Reviews documentation](https://linear.app/docs/diffs) | Source differences remain available in context for a human review. This is a code-review reference, not proof of packaging AI capability. | A readable ingredient comparison table drives the demonstration. Source/version references and a named fictional reviewer remain attached. |

## What changed

- Sticky cream navigation with product and resource disclosures, icon tiles, a featured workbench route and a clearer primary CTA.
- Oxblood footer with editorial invitation, product/explore/company directories, review principles, legal links, back-to-top and motion controls. No fabricated social accounts or trust badges.
- Consistent icons and hover/focus feedback across buttons, product cards, variant controls, navigation and footer links.
- New proposed-AI section with three selectable stages: source context, difference detection and human review. Replay/pause works; animation stops offscreen or when the document is hidden.
- French case compares the supplied fixture: approved “huile de colza” versus returned “huile de tournesol.” German case explicitly withholds comparison because the approved localized source is missing.
- Six-segment family chart: one wording-change case, one missing-source case, four mapped variants not reviewed. These are fictional fixture counts, not accuracy, productivity, savings or customer metrics.

## Scope

The demonstration is local scripted UI. It does not run OCR, translation validation, a model or a real release workflow. The copy labels this clearly. A text match does not mean packaging approval. Existing simulated workbench, forms and exports retain their previous boundaries.

## Verification

Production build and four hosting tests passed. Browser verification covered product/resource menus, click and keyboard controls, Escape focus return, outside dismissal, source-case switching, replay/pause/completion, manual motion-off steps, sticky-header anchor clearance, footer product navigation, and 1280/1024/390/320px layouts. No horizontal document overflow was observed at 390 or 320px. Clean production preview reported no console errors.

Screenshot evidence: qa/refinement/. A transient development hot-reload error from an unavailable icon name was corrected; final checks used the clean production build at http://127.0.0.1:4175/.
