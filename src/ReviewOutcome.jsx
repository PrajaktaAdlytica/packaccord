import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  GitDiff,
  UserCircle,
  ListChecks,
  WarningCircle,
  LockKey,
  LinkSimple,
  ClockCounterClockwise,
  Check,
} from "@phosphor-icons/react";
const cases = [
  {
    key: "FR350",
    label: "FR 350 g",
    finding: "Wording changed",
    source: "COPY-FR-v8 → PRF-FR350-r3",
    action: "Request a corrected proof",
    detail:
      "The returned proof says “huile de tournesol”. The approved source says “huile de colza”. Ask for a corrected proof, then compare the new version.",
    owner: "Mira Vale",
    state: "Review required",
    tone: "changed",
  },
  {
    key: "DE700",
    label: "DE 700 g",
    finding: "Approved source missing",
    source: "Approved German copy not supplied",
    action: "Obtain approved German copy",
    detail:
      "Keep this case unresolved. Obtain the approved localized source before comparing the wording. A translation is not a substitute for that source.",
    owner: "Mira Vale",
    state: "Unresolved",
    tone: "missing",
  },
];
export default function ReviewOutcome() {
  const [selected, setSelected] = useState(0);
  const item = cases[selected];
  return (
    <section
      className="outcome-section section"
      id="review-outcome"
      aria-labelledby="outcome-title"
    >
      <div className="outcome-heading">
        <div>
          <div className="eyebrow">
            <ListChecks aria-hidden="true" /> THE RESULT / A PREPARED REVIEW
            HANDOFF
          </div>
          <h2 id="outcome-title">
            A finding is useful.
            <br />
            <em>A clear next step is better.</em>
          </h2>
        </div>
        <p>
          Give your reviewer the difference, the evidence behind it and a
          suggested next action. Spend the conversation on what to do next, with
          the source already in view.
        </p>
      </div>
      <div className="outcome-workspace">
        <div className="outcome-workspace-head">
          <span>
            <ListChecks aria-hidden="true" />
            <strong>Your review packet</strong>
            <small>Morning Grain</small>
          </span>
          <span className="outcome-demo">ILLUSTRATIVE OUTPUT</span>
        </div>
        <div
          className="handoff-route"
          aria-label="Two example cases become two findings and two suggested follow-ups"
        >
          {[
            [FileText, "02", "Example cases"],
            [GitDiff, "02", "Findings to review"],
            [ListChecks, "02", "Suggested follow-ups"],
          ].map(([Icon, count, label], i) => (
            <React.Fragment key={label}>
              {i > 0 && (
                <span className="handoff-edge" aria-hidden="true">
                  <i />
                  <ArrowRight />
                </span>
              )}
              <div className="handoff-node">
                <Icon aria-hidden="true" />
                <strong>{count}</strong>
                <span>{label}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
        <div className="outcome-content">
          <aside className="outcome-summary">
            <div className="eyebrow">WHAT NEEDS ATTENTION</div>
            <div className="result-ring">
              <svg
                viewBox="0 0 200 200"
                role="img"
                aria-label="Two fictional exceptions: one wording change and one missing approved source"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="74"
                  fill="none"
                  stroke="#eaded1"
                  strokeWidth="13"
                />
                <circle
                  className="ring-segment ring-changed"
                  cx="100"
                  cy="100"
                  r="74"
                  fill="none"
                  stroke="#a64f3e"
                  strokeWidth="13"
                  strokeDasharray="222.48 464.96"
                  strokeDashoffset="0"
                  transform="rotate(-87 100 100)"
                />
                <circle
                  className="ring-segment ring-missing"
                  cx="100"
                  cy="100"
                  r="74"
                  fill="none"
                  stroke="#b4945b"
                  strokeWidth="13"
                  strokeDasharray="222.48 464.96"
                  strokeDashoffset="-232.48"
                  transform="rotate(-87 100 100)"
                />
              </svg>
              <div>
                <strong>02</strong>
                <span>open findings</span>
              </div>
            </div>
            <div className="outcome-legend">
              <span>
                <i className="changed" />1 wording change
              </span>
              <span>
                <i className="missing" />1 missing source
              </span>
            </div>
            <div className="release-count">
              <LockKey aria-hidden="true" />
              <strong>00</strong>
              <span>
                release approvals
                <br />
                <small>Human decision still required</small>
              </span>
            </div>
          </aside>
          <div className="outcome-ledger">
            <div className="ledger-heading">
              <span>FINDING → NEXT ACTION</span>
              <small>Select a case to inspect its handoff</small>
            </div>
            <div
              className="outcome-case-list"
              aria-label="Review handoff cases"
            >
              {cases.map((c, i) => (
                <button
                  key={c.key}
                  aria-pressed={selected === i}
                  className={"outcome-case " + c.tone}
                  onClick={() => setSelected(i)}
                >
                  <span className="case-locale">{c.label}</span>
                  <span>
                    <strong>{c.finding}</strong>
                    <small>{c.action}</small>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </button>
              ))}
            </div>
            <article
              className={"handoff-detail " + item.tone}
              key={item.key}
              aria-live="polite"
            >
              <div className="handoff-detail-top">
                <span>
                  <LinkSimple aria-hidden="true" />
                  {item.source}
                </span>
                <span className="handoff-status">
                  <WarningCircle aria-hidden="true" />
                  {item.state}
                </span>
              </div>
              <div className="handoff-action">
                <span className="action-icon">
                  <ListChecks aria-hidden="true" />
                </span>
                <div>
                  <small>SUGGESTED NEXT ACTION</small>
                  <h3>{item.action}</h3>
                  <p>{item.detail}</p>
                </div>
              </div>
              <div className="handoff-owner">
                <span>
                  <UserCircle aria-hidden="true" />
                  <span>
                    <strong>{item.owner}</strong>
                    <small>Fictional reviewer · decision pending</small>
                  </span>
                </span>
                <a
                  href={
                    "/demo/proofmap" + (selected === 1 ? "?case=DE700" : "")
                  }
                >
                  Review this case
                  <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
        <div className="outcome-note">
          <FileText aria-hidden="true" />
          <p>
            Fictional case counts, not performance metrics. This shows a
            proposed handoff; no live AI analysis, assignment or release has
            occurred.
          </p>
        </div>
      </div>
      <div className="outcome-benefits">
        {[
          [
            LinkSimple,
            "Less hunting for context.",
            "The finding travels with its source and version.",
          ],
          [
            ListChecks,
            "A specific next action.",
            "Reviewers can see what needs correction or collection.",
          ],
          [
            ClockCounterClockwise,
            "A record to return to.",
            "Carry the reason and reviewer into the next review.",
          ],
        ].map(([Icon, title, copy]) => (
          <article key={title}>
            <Icon aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
