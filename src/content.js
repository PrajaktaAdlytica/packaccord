const entry = (nav, label, title, intro, image, sections, links = [], cta) => ({
  nav,
  label,
  title,
  intro,
  image,
  sections,
  links,
  cta,
});
const s = (title, ...paragraphs) => [title, paragraphs];
const modLinks = [
  ["ProofMap", "/products/proofmap"],
  ["Market Label Rules", "/products/market-label-rules"],
  ["Artwork Impact", "/products/artwork-impact"],
  ["Release History", "/products/release-history"],
];
export const pages = {
  "/platform": entry(
    "Platform",
    "THE CONNECTED PLATFORM",
    "The whole story behind the proof.",
    "From an approved amendment to the printer’s return, keep the evidence and the reviewer together.",
    "hero.webp",
    [
      s(
        "One change, a connected record.",
        "PackAccord is a research-stage concept for packaging operations teams handling artwork across markets. It brings approved wording, artwork variants and printer-returned proofs into the same review packet.",
        "The starting question is precise: did the approved change reach the proof that actually came back?",
      ),
      s(
        "Four jobs, one human decision.",
        "ProofMap connects approved text to the returned proof. Market Label Rules organizes source-linked market references. Artwork Impact tracks which variants a change may affect. Release History preserves the record of review.",
        "The modules support a qualified reviewer. They do not certify compliance or authorize printing.",
      ),
      s(
        "An explicit boundary around every record.",
        "Keep the source reference, version, date, finding, evidence gap, owner, decision, next action and export status visible. If the source is missing, the case remains unresolved.",
        "The live preview contains fictional fixtures only. Real data access, integrations and processing terms would be agreed before an evaluation.",
      ),
    ],
    modLinks,
  ),
  "/products/proofmap": entry(
    "ProofMap",
    "01 / PROOFMAP",
    "The approved line. The returned proof.",
    "Trace a wording change all the way to the printer’s return, with the source and difference in view.",
    "proofmap.webp",
    [
      s(
        "Start with an approved source.",
        "Identify the approved localized copy, its version, approval date and the carton variant it applies to. Pair it with the actual returned proof revision.",
        "In the fictional FR350 case, COPY-FR-v8 specifies huile de colza. PRF-FR350-r3 still says huile de tournesol.",
      ),
      s(
        "Bring the exception into view.",
        "Show the approved and observed wording together. Keep source dates and revision identifiers beside the finding so a reviewer can inspect the basis for the comparison.",
        "This preview uses a scripted example. It does not extract live PDFs, run OCR or infer regulatory correctness.",
      ),
      s(
        "Record the decision and next action.",
        "The reviewer can block the simulated release, request correction or keep the case under review. A reason accompanies the record.",
        "Exporting the demo creates a fictional JSON record. It sends no supplier message and grants no authority to print.",
      ),
    ],
    [
      ["Inspect FR350", "/demo/proofmap"],
      ["Evaluate ProofMap", "/request-pilot"],
      ["Source missing case", "/demo/proofmap?case=DE700"],
    ],
  ),
  "/products/market-label-rules": entry(
    "Market Label Rules",
    "02 / MARKET LABEL RULES",
    "Give every requirement a source.",
    "Organize relevant market wording and reference versions for the specialist who owns the decision.",
    "rules.webp",
    [
      s(
        "A reference needs a context.",
        "Keep market, language, product category, source owner, document version and review date together. A checklist without provenance should not become a release authority.",
      ),
      s(
        "Make uncertainty visible.",
        "Missing localized wording or an unverified requirement remains an open item. In the DE700 example, approved German copy is absent; the case cannot be resolved by borrowing the French source.",
      ),
      s(
        "Keep the specialist in control.",
        "This proposed module supports a specialist-owned reference workflow. It is not a maintained legal database, legal advice or a compliance certification.",
        "An evaluation must agree the source set, permitted use, review responsibility and update process.",
      ),
    ],
    [
      ["Inspect the source gap", "/demo/proofmap?case=DE700"],
      ["Review authority", "/trust"],
    ],
  ),
  "/products/artwork-impact": entry(
    "Artwork Impact",
    "03 / ARTWORK IMPACT",
    "One amendment. Every affected version.",
    "Follow a change through the carton family, without losing market, size or revision context.",
    "dieline.webp",
    [
      s(
        "Map the family before the change.",
        "Identify artwork by product, market, language, pack size and revision. A visually similar carton is not evidence that the same approved copy applies.",
      ),
      s(
        "Separate affected from unknown.",
        "The illustrated family includes FR350, FR700, DE700, ES350, IT350 and NL500. Only FR350’s mismatch and DE700’s evidence gap are demonstrated. The other variants have no asserted review outcome.",
      ),
      s(
        "Give each exception an owner.",
        "Keep the proposed impact, supporting source and next action with the relevant variant. An operator can organize the queue; a qualified reviewer owns the consequential decision.",
      ),
    ],
    [
      ["Food brand workflow", "/solutions/food-brands"],
      ["Explore the example", "/demo"],
    ],
  ),
  "/products/release-history": entry(
    "Release History",
    "04 / RELEASE HISTORY",
    "A decision worth keeping.",
    "Preserve who reviewed which proof, against which source, and why.",
    "history.webp",
    [
      s(
        "Versions belong in the record.",
        "Keep source and returned-proof identifiers alongside the decision date. New revisions should not silently rewrite the basis of an earlier review.",
      ),
      s(
        "A reason makes the next review clearer.",
        "Record the reviewer, decision, rationale, unresolved gap and dated next action. Make superseded versions distinguishable from the current packet.",
      ),
      s(
        "A demo export is an example, not a release.",
        "The workbench exports JSON containing fictional labels and external_release_authorized: false. Decisions exist in the current browser session and reset when the page reloads.",
        "Immutable audit storage, signatures and system integrations are not implemented in this concept.",
      ),
    ],
    [
      ["Try a record export", "/demo/proofmap"],
      ["Data handling", "/trust"],
    ],
  ),
  "/solutions": entry(
    "Use cases",
    "PACKAGING TEAMS",
    "The same change. Different handoffs.",
    "Start with the workflow your team already owns, then agree the evidence an evaluation needs.",
    "evaluation.webp",
    [
      s(
        "Food brands",
        "A late ingredient amendment must be carried into localized carton variants and the printer’s return. Morning Grain demonstrates one fictional version of that problem.",
      ),
      s(
        "Personal-care brands",
        "A proposed use case is tracing approved claim or warning amendments across formats and markets. It requires its own source set and qualified review; the food example does not validate this workflow.",
      ),
      s(
        "Agencies and print partners",
        "Make responsibilities and revision handoffs explicit. The brand supplies approved source wording, artwork teams manage variants, and returned proofs remain tied to their revision and reviewer.",
      ),
    ],
    [
      ["Food brands", "/solutions/food-brands"],
      ["Personal care", "/solutions/personal-care"],
      ["Agencies & print partners", "/solutions/agencies-and-print-partners"],
    ],
  ),
  "/solutions/food-brands": entry(
    "Food brands",
    "USE CASE / FOOD",
    "Keep the ingredient change in view.",
    "A carton family can carry the same product through several markets. Each returned proof still needs its own evidence.",
    "carton.webp",
    [
      s(
        "The amendment",
        "The fictional Morning Grain case replaces one oil wording in the approved French copy. The FR350 printer return retains the previous wording.",
      ),
      s(
        "The source matters",
        "Different markets may require different approved localized sources. DE700 has no approved German source in the demo packet. No comparison conclusion is produced.",
      ),
      s(
        "The evaluation",
        "Begin with a permitted historical proof family and its approved source. Use an adjudicated baseline and measure misses, false flags and review effort before considering a larger scope.",
      ),
    ],
    [
      ["Inspect the cereal example", "/demo/proofmap"],
      ["Discuss a scoped evaluation", "/request-pilot"],
    ],
  ),
  "/solutions/personal-care": entry(
    "Personal care",
    "PROPOSED USE CASE",
    "Carry the approved claim through.",
    "Explore a source-linked review of approved claim and warning changes across packaging formats.",
    "rules.webp",
    [
      s(
        "Define the exact statement",
        "Record the approved claim or warning, applicable market, product and source version. A broad category rule is not enough to decide a specific artwork question.",
      ),
      s(
        "Follow the formats",
        "An outer carton, label and other formats may have different copy space and approval histories. The proposed workflow would map those relationships and make unresolved sources visible.",
      ),
      s(
        "Validate this workflow separately",
        "This is a proposed application, not a demonstrated compliance engine. A specialist, authorized source set and dedicated evaluation protocol are prerequisites. The Morning Grain demo does not establish performance for personal care.",
      ),
    ],
    [
      ["Market Label Rules", "/products/market-label-rules"],
      ["Discuss this use case", "/contact"],
    ],
  ),
  "/solutions/agencies-and-print-partners": entry(
    "Agencies & print partners",
    "USE CASE / HANDOFFS",
    "A clearer return to the brand.",
    "Bring source versions and proof revisions into the same conversation.",
    "proofmap.webp",
    [
      s(
        "Name the responsibilities",
        "The brand’s accountable owner identifies the approved source. The artwork operator tracks variants. The print partner returns an identified proof revision. A designated specialist reviews the packet.",
      ),
      s(
        "Keep corrections attached",
        "When a proof differs, record the finding and required correction against that specific version. In the demo, no correction message is actually sent to a supplier.",
      ),
      s(
        "Start with a shared baseline",
        "A proposed partner evaluation should use permitted historical examples and compare against the existing handoff. Measure review effort and errors without combining distinct buyer segments into a single demand claim.",
      ),
    ],
    [
      ["Example buyer account", "/demo/buyer-account"],
      ["Partner conversation", "/contact"],
    ],
  ),
  "/demo": entry(
    "Demo",
    "DEMO · SIMULATED DATA",
    "Open the record. Follow the evidence.",
    "Explore two fictional review cases. No account, real artwork or lead form is needed.",
    "dieline.webp",
    [
      s(
        "What you can do",
        "Inspect source and proof details, select a case, record a simulated decision with a reason, inspect the history and download a clearly marked fictional record.",
      ),
      s(
        "What happens to your changes",
        "Review actions stay in the current page session. Reloading or resetting clears them. The demo does not message a printer, process production data or authorize release.",
      ),
    ],
    [
      ["Example buyer account", "/demo/buyer-account"],
      ["Review boundaries", "/trust"],
    ],
  ),
  "/demo/buyer-account": entry(
    "Buyer account",
    "FICTIONAL ACCOUNT / ALDERFIELD PANTRY",
    "A named owner for the next step.",
    "An example commercial record, separate from the proof-review decision.",
    "history.webp",
    [
      s(
        "The buying group",
        "Budget owner: packaging operations director — fictional role. Operator: Rowan Ellis — fictional. Reviewer: Mira Vale — fictional packaging specialist.",
        "Organization: Alderfield Pantry Demo. Status: exploring a ProofMap evaluation. No real prospect or CRM connection is represented.",
      ),
      s(
        "Proposed scope",
        "One brand, one ingredient change type and an adjudicated historical packet. Baseline: the current source-to-proof review process.",
        "Data permission: demo fixtures only. Real-record permission and procurement review remain outstanding.",
      ),
      s(
        "Next commercial action",
        "Confirm a named budget owner, reviewer, approved sources, baseline and evaluation question. Pilot pricing is not agreed.",
        "This account does not represent a signed pilot, customer endorsement or validated demand.",
      ),
    ],
    [
      ["Proof review workbench", "/demo/proofmap"],
      ["Prepare an evaluation draft", "/request-pilot"],
    ],
  ),
  "/evaluation": entry(
    "Evaluation",
    "A COMMERCIAL STARTING POINT",
    "Scope one question. Evaluate it well.",
    "Start with ProofMap and one proof family. Agree the evidence, baseline and decision criteria before the evaluation.",
    "evaluation.webp",
    [
      s(
        "A proposed annual license",
        "Annual brand licenses are quoted in CZK (Kč), with SKU-based scope. Request a Czech koruna quote for your brand and proof volume.",
        "Pilot pricing is to be quoted after scope. Market Label Rules, Artwork Impact and Release History are separately scoped offers; no bundle or implementation promise is implied.",
      ),
      s(
        "Replay 100 adjudicated proofs",
        "Agree sampling rules, a baseline workflow and a named evaluator. Track critical misses, false flags and reviewer minutes. Capture source gaps, failed mappings and service costs.",
        "Set thresholds before testing. No benchmark results or accuracy claims have been measured in this preview.",
      ),
      s(
        "The people and permissions",
        "Identify a budget owner, day-to-day operator and qualified reviewer. Confirm authority to use approved copy, artwork and returned proofs, and agree data handling before any real records enter the workflow.",
      ),
      s(
        "Stop, revise or expand",
        "Review outcomes against the agreed protocol. A useful evaluation can reveal that the proposed workflow needs revision or should stop. It is not a commitment to buy a wider platform.",
      ),
    ],
    [
      ["Evaluation protocol", "/resources/evaluation-protocol"],
      ["Prepare a scope draft", "/request-pilot"],
      ["Guided demo request", "/request-demo"],
    ],
    ["Discuss an evaluation", "/request-pilot"],
  ),
  "/trust": entry(
    "Review & data",
    "EVIDENCE AND AUTHORITY",
    "Keep the decision with the person.",
    "Make the source, gaps and review boundary visible at every stage.",
    "folio.webp",
    [
      s(
        "Fictional preview",
        "All displayed company, supplier and reviewer records are synthetic. The workbench’s findings are scripted, not live model outputs. Generated product illustrations are original concept assets.",
      ),
      s(
        "Human release authority",
        "The preview cannot release packaging, certify compliance or send equipment commands. Exported records explicitly set external release authorization to false.",
      ),
      s(
        "Real-data prerequisites",
        "A real evaluation requires record permissions, an agreed controller and processor arrangement, handling and retention terms, a named reviewer and approved source scope. These are not established by using the demo.",
      ),
      s(
        "Current implementation",
        "Forms create local downloadable drafts. No submission service, identity provider, CRM, printer integration or production storage is connected. Security certifications and immutable audit guarantees are not claimed.",
      ),
    ],
    [
      ["Preview privacy", "/privacy"],
      ["Evaluation prerequisites", "/evaluation"],
    ],
  ),
  "/about": entry(
    "Company",
    "ABOUT PACKACCORD",
    "The proof deserves its whole story.",
    "PackAccord explores a clearer relationship between approved packaging copy, the artwork family and the proof that comes back.",
    "hero.webp",
    [
      s(
        "The problem we are exploring",
        "Packaging operations teams coordinate changes across variants, markets and external partners. An approved line is only part of the job; the returned proof must be reviewed against the right source.",
      ),
      s(
        "The direction",
        "Build a connected evidence record that helps a reviewer see differences, missing sources and the next action. Keep the interface understandable and the decision attributable.",
      ),
      s(
        "The current stage",
        "PackAccord is a research-stage concept and interactive frontend demonstration. There are no claimed customers, validated outcomes, certifications or live integrations.",
        "The next proposed step is a scoped evaluation with a named buyer, reviewer, baseline and permitted proof set.",
      ),
    ],
    [
      ["Read the research", "/research-notes"],
      ["Explore the product", "/platform"],
      ["Contact", "/contact"],
    ],
  ),
  "/resources": entry(
    "Resources",
    "THE EVIDENCE LIBRARY",
    "Useful records. Clear methods.",
    "Inspect the fictional case, understand the evaluation protocol and read the research behind the concept.",
    "history.webp",
    [
      s(
        "The sample case",
        "Morning Grain demonstrates an old ingredient statement in a returned proof and a second case with missing localized copy. Both are explicitly fictional.",
      ),
      s(
        "The proposed scorecard",
        "Measure misses, false flags, review minutes and unresolved evidence. Agree thresholds and sampling rules before running a real evaluation.",
      ),
      s(
        "The research record",
        "The project report preserves product scope, commercial hypotheses, acquisition ideas, source context and the complete page inventory. It distinguishes proposals from measured evidence.",
      ),
    ],
    [
      ["Fictional walkthrough", "/demo"],
      ["Evaluation protocol", "/resources/evaluation-protocol"],
      ["Research notes", "/research-notes"],
      ["Sources", "/sources"],
    ],
  ),
  "/resources/evaluation-protocol": entry(
    "Evaluation protocol",
    "PROPOSED PROTOCOL",
    "Measure the review. Keep the gaps.",
    "A historical replay should test a defined question against an agreed baseline.",
    "evaluation.webp",
    [
      s(
        "The sample and comparator",
        "Select 100 adjudicated proofs with approved source records. Define inclusion criteria, change types, market coverage and known evidence gaps. Preserve the original review outcome as the comparator.",
      ),
      s(
        "The measurements",
        "Track critical misses, false flags per proof, reviewer minutes and unresolved records. Report sample composition and the consequence of each miss; do not hide critical failures in an aggregate accuracy number.",
      ),
      s(
        "Thresholds before results",
        "Name the evaluator and agree failure thresholds before the replay. Record costs, missing inputs and mapping failures. No success thresholds or measured results have been established in this concept.",
      ),
      s(
        "A recorded decision",
        "At the end, decide whether to stop, revise or expand. Retain the protocol version, observations, reviewer rationale and next action. A pilot requires separate scope, permission and commercial agreement.",
      ),
    ],
    [
      ["Scope an evaluation", "/request-pilot"],
      ["Research assumptions", "/research-notes"],
    ],
  ),
  "/research-notes": entry(
    "Research notes",
    "RESEARCH-STAGE PROJECT",
    "Keep assumptions in the open.",
    "The original product research, commercial hypotheses and implementation brief remain available for inspection.",
    "history.webp",
    [
      s(
        "Naming and provenance",
        "PackAccord is the current concept name. CartonVerb appears in the historical naming context in the original brief. Historical domain statements are not current availability or ownership verification.",
      ),
      s(
        "Commercial hypotheses",
        "Historical USD pricing models are research scenarios. Current Czech commercial quotes are issued in CZK (Kč); final scope and price are agreed individually.",
        "The $100,000 objective concerns a potential sale of the platform or business; it is not an annual subscription price or a validated valuation.",
      ),
      s(
        "Acquisition and operating notes",
        "The complete research report retains LinkedIn and advertising test ideas, buyer segmentation, barriers, Notion fields, expansion hypotheses and the requirements coverage. These are proposed tests, not campaigns already run.",
      ),
      [
        "The complete source of truth",
        [
          "Read the original research and IA for the full rationale, sources, assumptions and page inventory.",
        ],
        ["Open the full research report", "/research/index.html"],
      ],
    ],
    [
      ["Source index", "/sources"],
      ["Commercial scope", "/evaluation"],
    ],
  ),
  "/sources": entry(
    "Sources",
    "SOURCE INDEX",
    "Context, with its limits attached.",
    "These references informed the product research. They are not endorsements or evidence that this concept has been validated.",
    "rules.webp",
    [
      [
        "ManageArtworks",
        [
          "Vendor context for packaging artwork management and related workflow capabilities. This establishes category context, not a verified comparison of performance.",
        ],
        ["Visit ManageArtworks", "https://www.manageartworks.com/"],
      ],
      [
        "GlobalVision",
        [
          "Vendor context for proofreading and inspection workflows. No benchmark against PackAccord has been performed.",
        ],
        ["Visit GlobalVision", "https://www.globalvision.co/"],
      ],
      s(
        "Original demonstration assets",
        "Morning Grain, Alderfield Pantry Demo, Foldline Print Demo and the reviewer records are fictional. Illustrations were generated for this concept. The sample source and returned-proof text are synthetic fixtures.",
      ),
      [
        "Research details",
        [
          "The full report contains the broader source trail and distinctions between observations, assumptions and proposed experiments.",
        ],
        ["Read the full research", "/research/index.html"],
      ],
    ],
  ),
  "/sign-in": entry(
    "Sign in",
    "PACKACCORD ACCESS",
    "Your next review starts here.",
    "Explore the isolated example workspace. This concept has no connected identity service and does not collect passwords.",
    "history.webp",
    [
      [
        "Open the example workspace",
        [
          "No account is needed. Inspect fictional proofs, record local simulated decisions and export a sample record.",
        ],
        ["Enter the demo workspace", "/demo/proofmap"],
      ],
      [
        "Looking for a guided walkthrough?",
        [
          "Prepare a local request draft with your role and the workflow you would like to explore. The preview does not submit it.",
        ],
        ["Prepare a demo request", "/request-demo"],
      ],
      s(
        "Account access",
        "Production accounts, SSO and password reset are not enabled. No credentials should be entered into this preview.",
      ),
    ],
    [],
    ["Enter demo workspace", "/demo/proofmap"],
  ),
  "/privacy": entry(
    "Privacy",
    "PREVIEW PRIVACY NOTICE",
    "Your data in this preview.",
    "An explanation of the current frontend behavior. Production processing arrangements are not yet established.",
    "history.webp",
    [
      s(
        "Forms and requests",
        "Name, email, organization, role and message fields are held in the current page’s memory. Submitting a form prepares a local draft; it does not send an enquiry. Downloading saves that draft to your device. Reloading clears it.",
      ),
      s(
        "Review records",
        "The workbench loads a bundled fictional fixture. Simulated review reasons and history remain in the page session and can be downloaded by the user. There is no connected production database or artwork upload.",
      ),
      s(
        "Delivery and future processing",
        "No analytics SDK or marketing tracker is included in the authored frontend. Hosting providers may process ordinary request metadata under their own infrastructure policies.",
        "Before a production service collects real data, its controller, contact, purposes, processors, retention and rights procedures must be confirmed and reflected in an operative notice.",
      ),
    ],
    [
      ["Contact draft", "/contact"],
      ["Review & data", "/trust"],
    ],
  ),
  "/terms": entry(
    "Preview terms",
    "CONCEPT PREVIEW",
    "Understand the scope of this preview.",
    "Fictional records and simulated actions are provided to explore the proposed workflow.",
    "history.webp",
    [
      s(
        "Use of the demonstration",
        "The interface is a concept preview. Data, reviewer names, supplier records and decisions are fictional. Do not rely on the examples to approve artwork, select legally required wording or release packaging.",
      ),
      s(
        "No operational commitment",
        "No live service level, accuracy, certification, integration, paid contract or release authority is represented. Commercial and evaluation terms would require a separate agreement.",
      ),
      s(
        "Production terms remain to be established",
        "The operating legal entity, operative contract and actual processing arrangements must be confirmed before a production launch. This page explains the current preview; it is not a substitute for those arrangements.",
      ),
    ],
    [
      ["Evaluation scope", "/evaluation"],
      ["Contact", "/contact"],
    ],
  ),
  "/accessibility": entry(
    "Accessibility",
    "ACCESSIBLE OPERATION",
    "Read the story at your own pace.",
    "The product evidence remains available without animation.",
    "proofmap.webp",
    [
      s(
        "Keyboard and reading",
        "A skip link moves to the content. Navigation, case selection, review controls, forms and FAQ disclosures use native interactive elements and visible focus styles. The demo provides text versions of the source and proof.",
      ),
      s(
        "Motion preferences",
        "The page follows the system reduced-motion preference and provides a Motion control in the footer. Turning it off removes the GSAP scene animation. Product decisions never depend on scroll position.",
      ),
      s(
        "Scope of verification",
        "This build is checked at desktop and mobile sizes and through the primary browser interactions. No formal accessibility conformance claim is made. Generated artwork is illustrative; critical evidence and labels are rendered as text.",
      ),
    ],
    [
      ["Contact draft", "/contact"],
      ["Text-based workbench", "/demo/proofmap"],
    ],
  ),
};

export const funding = { amount: "USD 575,000", investor: "RedQueen Fund", date: "12. 1. 2026", isoDate: "2026-01-12", domain: "packaccord.com" };
pages["/news/packaccord-redqueen-funding"] = entry("Funding announcement", "NEWS · 12. 1. 2026", "PackAccord announces USD 575,000 in funding from RedQueen Fund.", "Praha, Czechia — 12 January 2026. PackAccord announces USD 575,000 in funding from RedQueen Fund.", "evaluation.webp", [s("Evidence for every packaging change", "PackAccord focuses on helping packaging teams trace approved copy through artwork and printer proofs. Its product suite comprises ProofMap, Market Label Rules, Artwork Impact and Release History.", "The workflow brings source versions, proposed differences and unresolved items together for human review. Packaging and regulatory reviewers retain responsibility for release decisions."), s("Funding announcement", "Investor: RedQueen Fund. Funding amount: USD 575,000. Announcement date: 12. 1. 2026. ", "Explore the interactive product demonstration to see the packaging review workflow. Demonstration records remain illustrative."), s("Company information", "PackAccord · Czechia", "Pivovarnická 166/17 · 180 00  Praha · CZECHIA", "hello@packaccord.com")], [["RedQueen Fund", "https://redqueenfund.com"], ["Explore ProofMap", "/products/proofmap"]]);
pages["/news"] = entry("News", "PACKACCORD NEWS", "Company news.", "Updates from PackAccord in Czechia.", "history.webp", [s("12. 1. 2026 · Funding", "PackAccord announces USD 575,000 in funding from RedQueen Fund.")], [["Read the funding announcement", "/news/packaccord-redqueen-funding"]]);
