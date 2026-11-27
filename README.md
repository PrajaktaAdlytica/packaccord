# PackAccord — option 1 implementation

A responsive React/Vite frontend based on the approved Carton Theatre board. 27 planned routes, original brand assets, animated homepage, four product pages, supporting content, fictional ProofMap workbench, and local request drafts.

## Run

npm install
npm run dev -- --host 127.0.0.1 --port 4174

npm run build
npm run test:sites

Vite emits dist/client. The preserved Product Design starter also emits the Sites worker and hosting metadata. vercel.json configures Vercel static SPA routing. No deployment or custom domain has been created for this build.

## Latest refinement

The navigation, footer, icons and hover states were redesigned on 27 November 2026. The homepage now includes an interactive, explicitly simulated AI comparison and a six-variant status chart. See REFINEMENT-RESEARCH.md for sources, choices and verification. The running production preview is http://127.0.0.1:4175/; the development server remains on 4174.

## Scope

- FR350: approved colza versus returned tournesol. Review requires a reason and records a simulated decision.
- DE700: approved localized source missing. Case remains unresolved.
- Session-only history, reset, and JSON download with explicit fictional/release-disabled flags.
- Forms validate inputs and create local downloadable drafts. Nothing is submitted.
- Sign-in is an explicit demo entry; there is no identity backend or password collection.
- No real OCR, AI analysis, regulatory database, immutable storage, CRM, printer connection, or payment integration.
- Commercial assumptions and research remain labeled and linked.

## Review

See design-qa.md and qa/ for browser evidence and final visual comparison. BRAND.md records identity and asset provenance. artwork-source/ retains generation originals and available prompts. public/ contains optimized runtime assets.

The brand license hypothesis is $30k annually; the separate $100k business-sale objective is not pricing or a validated valuation. Real evaluation scope, data handling, operating entity, contact service and legal terms require confirmation before production launch.

## Review outcome and cinematic motion

The homepage now follows AI assistance with an interactive review-handoff section: an animated exception chart, source-linked findings, suggested next actions and a fictional reviewer. The evidence panels remain upright. The FAQ has a warm paper treatment and expandable cards. Scroll-driven artwork depth, packet entrances, chart construction and reading progress respect motion controls. See design-qa.md and qa/outcome/ for verification. All displayed outcome counts are fictional examples, not live AI results or performance claims.

## Deployment and vector logo set

See DEPLOYMENT.md for Vercel import instructions. The approved Precision Fold SVG collection is in public/brand/, with full-color, oxblood, black and reversed icon/horizontal/stacked versions. Website branding and favicons use the approved mark.
