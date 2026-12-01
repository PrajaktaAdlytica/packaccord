import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  List,
  X,
  FileText,
  Printer,
  UserCircle,
  CheckCircle,
  WarningCircle,
  DownloadSimple,
  Pause,
  Play,
  LockKey,
  FileMagnifyingGlass,
  ChatCircleText,
  Plus,
} from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { pages } from "./content";
import { Header, Footer, ModuleGlyph } from "./SiteChrome";
import AIAssistance from "./AIAssistance";
import ReviewOutcome from "./ReviewOutcome";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/cormorant-garamond/latin-600-italic.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
gsap.registerPlugin(ScrollTrigger);
const A = "/assets/";
const modules = [
  [
    "ProofMap",
    "Trace an approved change from source to artwork and the returned proof.",
    "proofmap",
    "proofmap.webp",
  ],
  [
    "Market Label Rules",
    "Keep relevant market wording and source-linked requirements together.",
    "market-label-rules",
    "rules.webp",
  ],
  [
    "Artwork Impact",
    "See which artwork variants a change touches, and review them together.",
    "artwork-impact",
    "carton.webp",
  ],
  [
    "Release History",
    "Keep the reviewer, proof versions and decisions in sequence.",
    "release-history",
    "history.webp",
  ],
];
function Button({ to, children, secondary = false, ...props }) {
  const LeadingIcon = to?.includes("demo")
    ? FileMagnifyingGlass
    : to?.includes("request")
      ? ChatCircleText
      : null;
  return to ? (
    <a className={"button " + (secondary ? "secondary" : "")} href={to}>
      {LeadingIcon && <LeadingIcon aria-hidden="true" />}
      {children}
      <ArrowRight aria-hidden="true" />
    </a>
  ) : (
    <button className={"button " + (secondary ? "secondary" : "")} {...props}>
      {children}
      <ArrowRight aria-hidden="true" />
    </button>
  );
}
function Brand() {
  return (
    <a className="brand" href="/" aria-label="PackAccord home">
      <img src="/brand/mark-color.svg" alt="" />
      PackAccord
    </a>
  );
}
function Label({ children }) {
  return <div className="eyebrow">{children}</div>;
}
function Compare() {
  return (
    <div className="compare">
      <div className="compare-head">
        <Brand />
        <small>Proof evaluation</small>
      </div>
      <div className="compare-row">
        <FileText />
        <div>
          <strong>Approved source</strong>
          <small>COPY-FR-v8 · 12 Nov 2026</small>
        </div>
        <p>
          Approved wording<mark>huile de colza</mark>
        </p>
      </div>
      <div className="compare-row">
        <Printer />
        <div>
          <strong>Returned proof</strong>
          <small>PRF-FR350-r3 · 14 Nov 2026</small>
        </div>
        <p>
          Wording on proof<mark className="bad">huile de tournesol</mark>
        </p>
      </div>
      <div className="compare-row">
        <UserCircle />
        <div>
          <strong>Reviewer</strong>
          <small>Mira Vale · fictional</small>
        </div>
        <span className="status bad">Review required</span>
      </div>
      <div className="compare-bottom">
        <small>DEMO · SIMULATED DATA</small>
        <a href="/demo/proofmap">
          Review this proof <ArrowRight aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
function ModuleCards() {
  return (
    <div className="module-grid">
      {modules.map((m, i) => (
        <a className="module" href={"/products/" + m[2]} key={m[2]}>
          <div className="module-image">
            {i === 2 ? (
              <div className="mini-family">
                {Array.from({ length: 6 }, (_, j) => (
                  <img
                    key={j}
                    src={A + "carton.webp"}
                    alt="Morning Grain artwork variant"
                    loading="lazy"
                  />
                ))}
              </div>
            ) : (
              <img
                src={A + m[3]}
                alt={m[0] + " paper evidence tool"}
                loading="lazy"
              />
            )}
          </div>
          <div className="module-copy">
            <div className="module-meta">
              <ModuleGlyph index={i} />
              <small>
                0{i + 1} / {i === 0 ? "START HERE" : "CONNECTED MODULE"}
              </small>
            </div>
            <h3>{m[0]}</h3>
            <p>{m[1]}</p>
            <span>
              Explore {m[0]} <ArrowUpRight />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
function CTA() {
  return (
    <section className="evaluation-cta">
      <div className="cta-copy">
        <Label>A FOCUSED FIRST STEP</Label>
        <h2>
          Start with one
          <br />
          proof family.
        </h2>
        <p>
          One approved change, its artwork variants and a returned proof. See
          what the evidence can tell you.
        </p>
        <Button to="/request-pilot">Discuss an evaluation</Button>
        <a className="text-link" href="/resources/evaluation-protocol">
          Read the proposed protocol <ArrowUpRight />
        </a>
      </div>
      <img
        src={A + "evaluation.webp"}
        alt="Morning Grain carton beside a paper evaluation kit"
        loading="lazy"
      />
    </section>
  );
}
function Home({ motion }) {
  const [v, setV] = useState(0);
  const variants = [
    "FR 350 g",
    "FR 700 g",
    "DE 700 g",
    "ES 350 g",
    "IT 350 g",
    "NL 500 g",
  ];
  return (
    <>
      <section className="hero">
        <img
          className="hero-art"
          src={A + "hero.webp"}
          alt="Morning Grain carton unfolding into a paper stage"
          fetchPriority="high"
        />
        <div className="hero-copy">
          <Label>CONCEPT PREVIEW · DEMO — SIMULATED DATA</Label>
          <h1>
            Every change.
            <br />
            Every carton.
            <br />
            <em>Accounted for.</em>
          </h1>
          <p>
            Trace approved copy through
            <br />
            artwork and printer proofs.
          </p>
          <Button to="/demo/proofmap">Explore the proof</Button>
          <a className="hero-secondary" href="#how-it-works">
            Follow one change <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <div className="hero-tag source-tag">
          <CheckCircle weight="fill" />
          Approved source · v8
        </div>
        <div className="hero-tag issue-tag">
          <WarningCircle weight="fill" />
          FR 350 g · Old wording
        </div>
        <div className="hero-tag review-tag">
          <UserCircle />
          Human review required
        </div>
        <div className="hero-foot">
          <span>PACKAGING PROOF REVIEW, WITH A HUMAN AT THE CENTRE.</span>
          <span>
            SCROLL TO UNFOLD <ArrowRight aria-hidden="true" />
          </span>
        </div>
      </section>
      <section className="trace section" id="how-it-works">
        <div className="section-heading">
          <Label>01 / FOLLOW THE CHANGE</Label>
          <h2>One line changed. Follow it.</h2>
          <p>
            From the approved source, trace the updated wording through artwork
            and its market variants.
          </p>
        </div>
        <div className="trace-stage">
          <article className="source-note">
            <span>
              <FileText /> Approved source · v8
            </span>
            <small>12 Nov 2026 · COPY-FR-v8</small>
            <hr />
            <h4>Ingredients</h4>
            <p>
              Ingrédients : avoine complète, sucre, <mark>huile de colza</mark>,
              sel.
            </p>
            <small>Original fictional copy</small>
          </article>
          <img
            className="dieline"
            src={A + "dieline.webp"}
            alt="Unfolded Morning Grain carton dieline"
            loading="lazy"
          />
          <div className="variant-panel">
            <h3>Six variants to review</h3>
            <div className="variants">
              {variants.map((x, i) => (
                <button key={x} onClick={() => setV(i)} aria-pressed={v === i}>
                  <img src={A + "carton.webp"} alt="" loading="lazy" />
                  <span>{x}</span>
                </button>
              ))}
            </div>
            <p className="variant-status" aria-live="polite">
              {v === 0
                ? "FR 350 g · Returned proof has old wording"
                : v === 2
                  ? "DE 700 g · Approved localized source missing"
                  : variants[v] + " · Mapping shown; review not demonstrated"}
            </p>
          </div>
        </div>
      </section>
      <section className="proof-section section">
        <div className="proof-copy">
          <Label>02 / MAKE THE DIFFERENCE VISIBLE</Label>
          <h2>
            The printer proof
            <br />
            tells a different
            <br />
            <em>story.</em>
          </h2>
          <p>
            The returned proof uses the old ingredient wording. Bring the
            difference to the reviewer before the next step.
          </p>
          <img
            src={A + "proof-detail.webp"}
            alt="Close-up of a paper ingredient proof showing old wording"
            loading="lazy"
          />
        </div>
        <Compare />
      </section>
      <AIAssistance motion={motion} />
      <ReviewOutcome />
      <section className="modules-section section">
        <div className="section-heading">
          <Label>03 / A CONNECTED RECORD</Label>
          <h2>Four ways to keep the record together.</h2>
          <p>
            A focused set of modules to trace changes, compare proofs and
            preserve the reviewer’s decision.
          </p>
        </div>
        <ModuleCards />
      </section>
      <section className="review-section">
        <img
          src={A + "folio.webp"}
          alt="Open reviewer folio holding a carton proof and source pocket"
          loading="lazy"
        />
        <div className="review-copy">
          <Label>04 / THE HUMAN DECISION</Label>
          <h2>
            The final decision
            <br />
            stays with your
            <br />
            <em>reviewer.</em>
          </h2>
          <p>
            Bring together the proof, its evidence and the open items. Then
            record the reviewer’s decision.
          </p>
          <Button secondary to="/demo/proofmap?case=DE700">
            Inspect the missing source
          </Button>
        </div>
        <div className="folio-label">
          <WarningCircle />
          <span>
            <strong>DE 700 g · Source missing</strong>
            <small>Unresolved · obtain approved localized copy</small>
          </span>
        </div>
      </section>
      <section className="protocol section">
        <div>
          <Label>05 / EVALUATE THE WORKFLOW</Label>
          <h2>
            Proof before
            <br />
            <em>promises.</em>
          </h2>
          <p>
            Start with your existing review process as the baseline. Agree what
            success means before a paid evaluation begins.
          </p>
          <a className="text-link" href="/evaluation">
            Explore evaluation & pricing <ArrowUpRight />
          </a>
        </div>
        <div className="protocol-steps">
          {[
            [
              "01",
              "Define the packet",
              "One brand, one change type, a named reviewer and permitted records.",
            ],
            [
              "02",
              "Replay 100 proofs",
              "An adjudicated sample. Track misses, false flags and review minutes.",
            ],
            [
              "03",
              "Review the result",
              "Record gaps and service costs. Decide whether to stop, revise or expand.",
            ],
          ].map((x) => (
            <article key={x[0]}>
              <span>{x[0]}</span>
              <div>
                <h3>{x[1]}</h3>
                <p>{x[2]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="faq section" id="questions">
        <div className="faq-intro">
          <ChatCircleText className="faq-symbol" aria-hidden="true" />
          <Label>A FEW USEFUL ANSWERS</Label>
          <h2>Before the next proof.</h2>
          <p>A few clear answers, so you know what to expect.</p>
          <img
            src={A + "history.webp"}
            alt=""
            className="faq-art"
            loading="lazy"
          />
        </div>
        <div className="faq-answers">
          {[
            [
              "Does PackAccord approve packaging?",
              "No. The concept organizes evidence and differences. A qualified reviewer retains the release decision. It provides no legal or regulatory certification.",
            ],
            [
              "Can I try it with real artwork?",
              "This preview uses fictional records only. A real evaluation requires an agreed scope, permission, data-handling terms and named reviewer.",
            ],
            [
              "What happens when a source is missing?",
              "The case stays unresolved. The reviewer sees the gap, owner and next action. No match is inferred from missing evidence.",
            ],
            [
              "How is the platform priced?",
              "Annual brand licenses and pilots are quoted in CZK (Kč), based on SKU volume and agreed scope. Request a Czech koruna quote.",
            ],
          ].map((x) => (
            <details key={x[0]}>
              <summary>
                {x[0]}
                <Plus aria-hidden="true" />
              </summary>
              <p>{x[1]}</p>
            </details>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
function Demo() {
  const [data, setData] = useState(null),
    [selected, setSelected] = useState(
      location.search.includes("DE700") ? 1 : 0,
    ),
    [reason, setReason] = useState(""),
    [events, setEvents] = useState([]),
    [notice, setNotice] = useState("");
  useEffect(() => {
    fetch("/fixture.json")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setNotice("Could not load the example. Please reload."));
  }, []);
  if (!data)
    return (
      <main className="section">
        <h1>Opening the proof…</h1>
        <p>{notice || "Loading fictional evidence."}</p>
      </main>
    );
  let c = data.cases[selected],
    history = events.filter((e) => e.case_id === c.case_id);
  function record(action) {
    if (!reason.trim()) {
      setNotice(
        "Add a reason so the next reviewer can understand this decision.",
      );
      return;
    }
    setEvents([
      ...events,
      {
        case_id: c.case_id,
        actor: "Mira Vale (fictional)",
        action,
        rationale: reason.trim(),
        at: new Date().toISOString(),
      },
    ]);
    setReason("");
    setNotice(
      "Simulated decision recorded in this session. No message or release was sent.",
    );
  }
  function download() {
    let output = {
      ...data,
      artifact_type: "Simulated review export",
      not_generated_by_working_prototype: false,
      exported_at: new Date().toISOString(),
      cases: data.cases.map((x) => {
        let h = events.filter((e) => e.case_id === x.case_id);
        return {
          ...x,
          reviewed_decision: h.at(-1)?.action || "Pending simulated review",
          rationale: h.at(-1)?.rationale || null,
          decision_at: h.at(-1)?.at || null,
          decision_history: h,
          record_status: x.case_id.includes("DE700")
            ? "unresolved"
            : h.length
              ? "held_simulated"
              : "review_required",
          export_status: "exported_simulated",
          external_release_authorized: false,
        };
      }),
    };
    saveFile(output, "packaccord-simulated-review.json");
    setNotice("Simulated record exported. No print release is authorized.");
  }
  return (
    <main className="workbench">
      <div className="workbench-top">
        <div>
          <Label>DEMO · SIMULATED DATA</Label>
          <h1>
            ProofMap <em>workbench.</em>
          </h1>
          <p>Alderfield Pantry Demo / Morning Grain / CHG-DEMO-014</p>
        </div>
        <div className="actions">
          <button
            className="outline"
            onClick={() => {
              setEvents([]);
              setReason("");
              setNotice("Demo reset. All simulated decisions cleared.");
            }}
          >
            Reset demo
          </button>
          <button className="button" onClick={download}>
            <DownloadSimple />
            Export record
          </button>
        </div>
      </div>
      <div className="demo-layout">
        <aside>
          <small>REVIEW QUEUE · 2 CASES</small>
          {data.cases.map((x, i) => (
            <button
              key={x.case_id}
              className={selected === i ? "selected" : ""}
              onClick={() => {
                setSelected(i);
                setReason("");
                setNotice("");
              }}
            >
              <img src={A + "carton.webp"} alt="" />
              <span>
                <strong>{i === 0 ? "FR 350 g" : "DE 700 g"}</strong>
                <small>
                  {i === 0 ? "Wording difference" : "Source missing"}
                </small>
              </span>
              <WarningCircle />
            </button>
          ))}
          <p>
            An isolated, scripted walkthrough. No artwork uploads or printer
            connections.
          </p>
          <a href="/demo/buyer-account">
            Example buyer account <ArrowUpRight />
          </a>
        </aside>
        <div className="case-panel">
          <div className="case-title">
            <div>
              <Label>{c.case_id}</Label>
              <h2>
                {selected === 0
                  ? "One word. A different ingredient."
                  : "A proof without its approved source."}
              </h2>
            </div>
            <span className="status bad">
              {selected === 1
                ? "Unresolved"
                : history.length
                  ? "Held · simulated"
                  : "Review required"}
            </span>
          </div>
          <div className="evidence-grid">
            <article>
              <Label>APPROVED SOURCE</Label>
              <h3>{c.source?.source_id || "Source not provided"}</h3>
              <small>
                {c.source
                  ? "Approved 12 Nov 2026 · version 8"
                  : "Approved localized copy is absent"}
              </small>
              <p className="ingredient">
                {selected === 0 ? (
                  <>
                    Ingrédients : avoine complète, sucre,{" "}
                    <mark>huile de colza</mark>, sel.
                  </>
                ) : (
                  <>
                    No approved German ingredient copy is available in this
                    packet.
                  </>
                )}
              </p>
            </article>
            <article>
              <Label>RETURNED PROOF</Label>
              <h3>{c.proof.proof_id}</h3>
              <small>Returned 14 Nov 2026 · revision 3</small>
              <p className="ingredient">
                {selected === 0 ? (
                  <>
                    Ingrédients : avoine complète, sucre,{" "}
                    <mark className="bad">huile de tournesol</mark>, sel.
                  </>
                ) : (
                  <>
                    Comparison withheld until the approved localized source is
                    supplied.
                  </>
                )}
              </p>
            </article>
          </div>
          <div className="finding">
            <WarningCircle />
            <div>
              <strong>{c.proposed_finding}</strong>
              <p>
                {selected === 0
                  ? "Scripted suggestion: confirm the source and request a corrected proof."
                  : "Evidence gap: approved German copy is missing. No match or mismatch conclusion can be drawn."}
              </p>
              <small>Scripted demo finding · no live AI analysis</small>
            </div>
          </div>
          <div className="decision">
            <div>
              <Label>HUMAN REVIEW</Label>
              <h3>
                Mira Vale <small>Fictional packaging specialist</small>
              </h3>
              <p>Operator: Rowan Ellis · Permission: demo fixtures only</p>
              <label htmlFor="reason">Decision reason</label>
              <textarea
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Explain the evidence, gap and next action…"
              />
              <div className="actions">
                <button
                  className="button"
                  onClick={() =>
                    record(
                      selected === 0
                        ? "Blocked for print release — simulated decision"
                        : "Leave unresolved — request approved copy",
                    )
                  }
                >
                  {selected === 0
                    ? "Block & request correction"
                    : "Keep unresolved & request copy"}
                  <ArrowRight aria-hidden="true" />
                </button>
                <button
                  className="outline"
                  onClick={() =>
                    record("Needs further review — simulated decision")
                  }
                >
                  Save for further review
                </button>
              </div>
            </div>
            <div className="next-action">
              <Label>NEXT ACTION</Label>
              <h3>
                {selected === 0
                  ? "Request a corrected proof."
                  : "Obtain the approved copy."}
              </h3>
              <p>{c.next_action}</p>
              <span>
                <LockKey />
                External release disabled
              </span>
            </div>
          </div>
          <p className="notice" role="status">
            {notice}
          </p>
          <div className="history">
            <Label>DECISION HISTORY</Label>
            {history.length ? (
              history.map((e, i) => (
                <article key={i}>
                  <strong>{e.action}</strong>
                  <p>{e.rationale}</p>
                  <small>
                    {e.actor} · {new Date(e.at).toLocaleString()}
                  </small>
                </article>
              ))
            ) : (
              <p>No decision recorded in this session.</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
function saveFile(data, name) {
  let u = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  let a = document.createElement("a");
  a.href = u;
  a.download = name;
  a.click();
  URL.revokeObjectURL(u);
}
function RequestForm({ kind }) {
  const [done, setDone] = useState(false),
    [values, setValues] = useState({});
  return (
    <main className="form-page section">
      <div>
        <Label>
          {kind === "pilot" ? "A FOCUSED EVALUATION" : "START A CONVERSATION"}
        </Label>
        <h1>
          {kind === "pilot"
            ? "Let’s scope one proof family."
            : kind === "demo"
              ? "A closer look at the proof."
              : "Every good review starts with a conversation."}
        </h1>
        <p>
          Bring a change, its source and the proof that came back. Define the
          question you want an evaluation to answer.
        </p>
        <img
          src={A + "evaluation.webp"}
          alt="Paper evaluation kit and carton"
        />
        <p className="form-note">
          Concept preview: this form creates a local request draft. It does not
          send your details or arrange a meeting. No production artwork is
          collected.
        </p>
        <a href="/privacy">
          How this preview handles data <ArrowUpRight />
        </a>
      </div>
      {done ? (
        <div className="form success" role="status">
          <CheckCircle size={44} />
          <h2>Your draft is ready.</h2>
          <p>
            Nothing has been submitted. Download the request to keep your scope,
            or return to edit it.
          </p>
          <Button
            onClick={() =>
              saveFile(
                { label: "LOCAL REQUEST DRAFT — NOT SUBMITTED", ...values },
                "packaccord-request-draft.json",
              )
            }
          >
            Download request draft
          </Button>
          <button className="text-link" onClick={() => setDone(false)}>
            Edit details
          </button>
          <a href="/demo/proofmap">
            Explore the example proof <ArrowRight aria-hidden="true" />
          </a>
        </div>
      ) : (
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            setValues(Object.fromEntries(new FormData(e.currentTarget)));
            setDone(true);
          }}
        >
          <Label>YOUR REQUEST</Label>
          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              required
              defaultValue={values.name}
            />
          </label>
          <div className="form-grid">
            <label>
              Work email
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue={values.email}
              />
            </label>
            <label>
              Organization
              <input
                name="organization"
                required
                defaultValue={values.organization}
              />
            </label>
          </div>
          <label>
            Your role
            <select name="role" defaultValue={values.role || ""} required>
              <option value="" disabled>
                Select your role
              </option>
              {[
                "Packaging operations",
                "Artwork / brand team",
                "Specialist reviewer",
                "Agency / print partner",
                "Other",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Area of interest
            <select name="module" defaultValue={values.module || "ProofMap"}>
              {modules.map((m) => (
                <option key={m[0]}>{m[0]}</option>
              ))}
            </select>
          </label>
          {kind === "pilot" && (
            <>
              <label>
                Data readiness
                <select name="readiness" defaultValue={values.readiness}>
                  <option>Exploring requirements</option>
                  <option>Approved sources and proofs available</option>
                  <option>Permission review required</option>
                </select>
              </label>
              <label>
                Reviewer and budget owner
                <input
                  name="owners"
                  placeholder="Roles or names, if identified"
                  defaultValue={values.owners}
                />
              </label>
            </>
          )}
          <label>
            What would you like to explore?
            <textarea
              name="message"
              required
              defaultValue={values.message}
              placeholder="Change type, markets and your evaluation question…"
            />
          </label>
          <label className="check">
            <input type="checkbox" required />I understand this saves a local
            draft and sends no enquiry.
          </label>
          <Button type="submit">Prepare request draft</Button>
          <small>
            No payment or commitment. Scope and pricing require agreement.
          </small>
        </form>
      )}
    </main>
  );
}
function Generic({ path }) {
  let d = pages[path];
  if (!d)
    return (
      <main className="section">
        <h1>Let’s find the right record.</h1>
        <Button to="/">Return home</Button>
      </main>
    );
  return (
    <main>
      <section className={"page-hero section " + (d.tone || "")}>
        <div>
          <Label>{d.label}</Label>
          <h1>{d.title}</h1>
          <p>{d.intro}</p>
          <Button to={d.cta?.[1] || "/demo/proofmap"}>
            {d.cta?.[0] || "Explore the proof"}
          </Button>
        </div>
        <img
          src={A + (d.image || "evaluation.webp")}
          alt="PackAccord paper evidence kit"
        />
      </section>
      {path === "/platform" && (
        <section className="section">
          <ModuleCards />
        </section>
      )}
      {path === "/demo" && (
        <section className="section choice-grid">
          {["The old wording came back.", "The source hasn’t arrived."].map(
            (x, i) => (
              <a key={x} href={"/demo/proofmap" + (i ? "?case=DE700" : "")}>
                <Label>
                  CASE 0{i + 1} / {i ? "DE 700 G" : "FR 350 G"}
                </Label>
                <h2>{x}</h2>
                <span>
                  Inspect the evidence <ArrowRight aria-hidden="true" />
                </span>
              </a>
            ),
          )}
        </section>
      )}
      <section className="editorial section">
        {d.sections.map((s, i) => (
          <article key={s[0]}>
            <div>
              <Label>
                {String(i + 1).padStart(2, "0")} / {d.label}
              </Label>
              <h2>{s[0]}</h2>
            </div>
            <div>
              {s[1].map((t, j) => (
                <p key={j}>{t}</p>
              ))}
              {s[2] && (
                <a className="text-link" href={s[2][1]}>
                  {s[2][0]} <ArrowUpRight />
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
      {d.links && (
        <section className="section related">
          <Label>CONTINUE EXPLORING</Label>
          <div>
            {d.links.map((l) => (
              <a key={l[1]} href={l[1]}>
                <h3>{l[0]}</h3>
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </section>
      )}
      {![
        "/privacy",
        "/terms",
        "/accessibility",
        "/sources",
        "/research-notes",
        "/sign-in",
      ].includes(path) && <CTA />}
    </main>
  );
}
export function App() {
  let path = location.pathname.replace(/\/$/, "") || "/";
  const [motion, setMotion] = useState(() => {
    try {
      return (
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        localStorage.getItem("packaccord-motion") !== "off"
      );
    } catch {
      return !matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
  });
  useEffect(() => {
    document.title =
      (path === "/"
        ? "Every change. Every carton."
        : path === "/demo/proofmap"
          ? "ProofMap demo"
          : pages[path]?.nav || "Start a conversation") + " — PackAccord";
    const q = matchMedia("(prefers-reduced-motion: reduce)"),
      f = () => setMotion(!q.matches);
    q.addEventListener("change", f);
    return () => q.removeEventListener("change", f);
  }, [path]);
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
    try {
      localStorage.setItem("packaccord-motion", motion ? "on" : "off");
    } catch {
      /* Storage is optional for the preview. */
    }
  }, [motion]);
  useEffect(() => {
    if (!motion) return;
    let lenis = new Lenis({ duration: 1.05, anchors: { offset: 0 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    let mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      if (path !== "/") return;
      gsap.to(".hero-art", {
        y: 90,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
      gsap.fromTo(
        ".dieline",
        { rotate: -5, y: 45 },
        {
          rotate: 3,
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: ".trace",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
      gsap.utils.toArray(".module-image>img").forEach((el) =>
        gsap.fromTo(
          el,
          { y: 30 },
          {
            y: -8,
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom center",
              scrub: 1,
            },
          },
        ),
      );
      gsap.fromTo(
        ".hero-tag",
        { y: 0 },
        {
          y: -38,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
      gsap.fromTo(
        ".outcome-workspace",
        { y: 65, scale: 0.97 },
        {
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".outcome-workspace",
            start: "top 95%",
            end: "top 35%",
            scrub: 0.7,
          },
        },
      );
      gsap.fromTo(
        ".faq-art",
        { y: 32, scale: 0.93 },
        {
          y: -15,
          scale: 1.03,
          ease: "none",
          scrollTrigger: {
            trigger: ".faq",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );
      gsap.fromTo(
        ".review-section>img",
        { scale: 1.06 },
        {
          scale: 1,
          scrollTrigger: {
            trigger: ".review-section",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    });
    mm.add("(min-width: 0px)", () => {
      if (path !== "/") return;
      const focusCleanups = [];
      gsap.fromTo(
        ".reading-progress",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#main",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        },
      );
      // Replay directional entrances from either scroll direction.
      const directions = [{ x: -42, y: 0 }, { x: 42, y: 0 }, { x: 0, y: 36 }, { x: 0, y: -30 }];
      gsap.utils.toArray(
        ".section-heading, .outcome-heading, .outcome-benefits article, .module-copy, .faq-intro, .faq-answers, .protocol article"
      ).forEach((el, index) => {
        const offset = directions[index % directions.length];
        const reveal = gsap.fromTo(el,
          { ...offset, opacity: 0.35 },
          { x: 0, y: 0, opacity: 1, duration: 0.8, ease: "power3.out", paused: true }
        );
        ScrollTrigger.create({
          trigger: el, start: "top 94%", end: "bottom 6%",
          onEnter: () => reveal.restart(),
          onEnterBack: () => reveal.restart(),
          onLeave: () => reveal.pause(0),
          onLeaveBack: () => reveal.pause(0)
        });
        // Keyboard focus must never wait for a decorative entrance.
        const show = () => reveal.progress(1).pause();
        el.addEventListener("focusin", show);
        focusCleanups.push(() => el.removeEventListener("focusin", show));
        el.dataset.revealDirection = ["left", "right", "bottom", "top"][index % 4];
      });
      gsap.fromTo(
        ".handoff-edge i",
        { scaleX: 0 },
        {
          scaleX: 1,
          stagger: 0.35,
          duration: 0.65,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: ".handoff-route",
            start: "top 88%",
            toggleActions: "restart reset restart reset",
          },
        },
      );
      gsap.fromTo(
        ".ring-segment",
        { strokeDasharray: "0 464.96" },
        {
          strokeDasharray: "222.48 464.96",
          stagger: 0.18,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".result-ring",
            start: "top 88%",
            toggleActions: "restart reset restart reset",
          },
        },
      );
      gsap.fromTo(
        ".outcome-case",
        { x: 18, opacity: 0.5 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.16,
          duration: 0.65,
          scrollTrigger: {
            trigger: ".outcome-case-list",
            start: "top 88%",
            toggleActions: "restart reset restart reset",
          },
        },
      );
      return () => focusCleanups.forEach(cleanup => cleanup());
    });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      mm.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.removeEventListener("load", refresh);
    };
  }, [motion, path]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header modules={modules} />
      {path === "/" && motion && (
        <div className="reading-progress" aria-hidden="true" />
      )}
      <div id="main">
        <a className="funding-announcement" href="/news/packaccord-redqueen-funding"><span>COMPANY NEWS · 12. 1. 2026</span><strong>PackAccord announces USD 575,000 from RedQueen Fund</strong><span>Read the announcement ↗</span></a>
        {path === "/" ? (
          <Home motion={motion} />
        ) : path === "/demo/proofmap" ? (
          <Demo />
        ) : ["/request-pilot", "/request-demo", "/contact"].includes(path) ? (
          <RequestForm
            kind={
              path === "/request-pilot"
                ? "pilot"
                : path === "/request-demo"
                  ? "demo"
                  : "contact"
            }
          />
        ) : (
          <Generic path={path} />
        )}
      </div>
      <Footer motion={motion} setMotion={setMotion} modules={modules} />
    </>
  );
}
