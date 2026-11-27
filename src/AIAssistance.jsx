import React, { useEffect, useRef, useState } from "react";
import {
  Scan,
  FileText,
  GitDiff,
  UserCircle,
  Play,
  Pause,
  ArrowCounterClockwise,
  ArrowRight,
  ArrowUpRight,
  Check,
  WarningCircle,
  Minus,
  LinkSimple,
  ChartBar,
  LockKey,
} from "@phosphor-icons/react";
const stages = [
  [
    FileText,
    "Bring the sources together",
    "Keep the approved version, proof and market attached to the same case.",
  ],
  [
    GitDiff,
    "Make the difference visible",
    "Align wording and flag a change—or make a missing source explicit.",
  ],
  [
    UserCircle,
    "Give the reviewer the context",
    "Present the finding, source reference and next action for a human decision.",
  ],
];
const ingredients = [
  ["Oats", "avoine complète", "avoine complète"],
  ["Sugar", "sucre", "sucre"],
  ["Oil", "huile de colza", "huile de tournesol"],
  ["Salt", "sel", "sel"],
];
export default function AIAssistance({ motion }) {
  const [sample, setSample] = useState("FR"),
    [stage, setStage] = useState(2),
    [playing, setPlaying] = useState(false),
    [visible, setVisible] = useState(false);
  const section = useRef(null),
    started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (!entry.isIntersecting) setPlaying(false);
        else if (!started.current) {
          started.current = true;
          if (motion) {
            setStage(0);
            setPlaying(true);
          }
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(section.current);
    const hide = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", hide);
    };
  }, [motion]);
  useEffect(() => {
    if (!motion || !playing || !visible) return;
    const timer = setTimeout(() => {
      if (stage < 2) setStage(stage + 1);
      else setPlaying(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, [playing, visible, stage, motion]);
  useEffect(() => {
    if (!motion) {
      setPlaying(false);
      setStage(2);
    }
  }, [motion]);
  const select = (next) => {
    started.current = true;
    setSample(next);
    setStage(2);
    setPlaying(false);
  };
  const replay = () => {
    started.current = true;
    if (playing) setPlaying(false);
    else if (motion) {
      setStage(0);
      setPlaying(true);
    } else setStage(2);
  };
  return (
    <section
      ref={section}
      className={"ai-section section " + (visible ? "is-visible" : "")}
      id="ai-assistance"
      aria-labelledby="ai-title"
      data-motion={motion ? "on" : "off"}
    >
      <div className="ai-heading">
        <div>
          <div className="eyebrow">
            <Scan aria-hidden="true" /> PROPOSED AI ASSISTANCE
          </div>
          <h2 id="ai-title">
            Less searching.
            <br />
            <em>More informed review.</em>
          </h2>
        </div>
        <p>
          AI could help align approved copy, surface changed wording and prepare
          a source-linked review. Your team keeps the judgment—and the final
          decision.
        </p>
      </div>
      <div className="ai-stage-layout">
        <div className="ai-explainer">
          <div className="ai-steps" aria-label="Comparison stages">
            {stages.map(([Icon, title, description], i) => (
              <button
                key={title}
                className={"ai-step " + (stage === i ? "is-current" : "")}
                aria-pressed={stage === i}
                onClick={() => {
                  started.current = true;
                  setPlaying(false);
                  setStage(i);
                }}
              >
                <span className="ai-step-number">0{i + 1}</span>
                <span className="ai-step-copy">
                  <Icon aria-hidden="true" />
                  <strong>{title}</strong>
                  <span>{description}</span>
                </span>
                <span className="step-meter" aria-hidden="true">
                  <i
                    className={playing && stage === i ? "running" : ""}
                    style={{
                      transform: stage >= i ? "scaleX(1)" : "scaleX(0)",
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
          <a className="text-link" href="/demo/proofmap">
            Try the review workbench <ArrowUpRight aria-hidden="true" />
          </a>
          <p className="ai-disclosure">
            Interactive simulation using fictional records. No live AI analysis
            runs in this preview.
          </p>
        </div>
        <div className="ai-workspace">
          <div className="ai-workspace-head">
            <span>
              <Scan aria-hidden="true" />
              <strong>ProofMap</strong>
              <span className="workspace-separator">/</span>Comparison replay
            </span>
            <span className="simulation-badge">SIMULATION</span>
          </div>
          <div className="ai-toolbar">
            <div className="case-switch" aria-label="Choose example case">
              <button
                aria-pressed={sample === "FR"}
                onClick={() => select("FR")}
              >
                FR 350 g <span>Wording change</span>
              </button>
              <button
                aria-pressed={sample === "DE"}
                onClick={() => select("DE")}
              >
                DE 700 g <span>Missing source</span>
              </button>
            </div>
            <button
              className="replay-button"
              onClick={replay}
              aria-label={
                playing
                  ? "Pause comparison replay"
                  : motion
                    ? "Replay comparison"
                    : "Show comparison result"
              }
            >
              {playing ? (
                <Pause aria-hidden="true" />
              ) : motion ? (
                <ArrowCounterClockwise aria-hidden="true" />
              ) : (
                <Check aria-hidden="true" />
              )}
              <span>{playing ? "Pause" : motion ? "Replay" : "Result"}</span>
            </button>
          </div>
          <div className="ai-evidence" data-stage={stage}>
            <div className="evidence-caption">
              <span>
                <LinkSimple aria-hidden="true" />
                {sample === "FR"
                  ? "COPY-FR-v8 → PRF-FR350-r3"
                  : "DE 700 g → approved source not supplied"}
              </span>
              <small>Morning Grain · fictional case</small>
            </div>
            {sample === "FR" ? (
              <div className="diff-table-wrap">
                <table className="diff-table">
                  <caption className="sr-only">
                    French ingredient comparison. One changed ingredient; three
                    matching ingredient phrases. A text match is not a release
                    approval.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Ingredient</th>
                      <th scope="col">Approved source</th>
                      <th scope="col">Returned proof</th>
                      <th scope="col">Finding</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ingredients.map(([name, source, proof], i) => (
                      <tr
                        key={name}
                        className={i === 2 && stage >= 1 ? "diff-row" : ""}
                      >
                        <th scope="row">{name}</th>
                        <td>
                          <span
                            className={
                              i === 2 && stage >= 1 ? "source-highlight" : ""
                            }
                          >
                            {source}
                          </span>
                        </td>
                        <td>
                          <span
                            className={
                              i === 2 && stage >= 1 ? "proof-highlight" : ""
                            }
                          >
                            {proof}
                          </span>
                        </td>
                        <td>
                          {stage === 0 ? (
                            <span className="result-label pending">
                              <Minus aria-hidden="true" />
                              To compare
                            </span>
                          ) : i === 2 ? (
                            <span className="result-label mismatch">
                              <WarningCircle aria-hidden="true" />
                              Changed
                            </span>
                          ) : (
                            <span className="result-label match">
                              <Check aria-hidden="true" />
                              Same text
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="missing-comparison">
                <div>
                  <FileText aria-hidden="true" />
                  <small>APPROVED GERMAN COPY</small>
                  <strong>Source not supplied.</strong>
                  <p>
                    A translation cannot stand in for the approved localized
                    source.
                  </p>
                </div>
                <div>
                  <WarningCircle aria-hidden="true" />
                  <small>COMPARISON STATUS</small>
                  <strong>
                    {stage === 0
                      ? "Check source coverage."
                      : "Comparison withheld."}
                  </strong>
                  <p>
                    {stage === 0
                      ? "Confirm that the required approved source is available."
                      : "Missing evidence is a finding. It is never a match."}
                  </p>
                </div>
              </div>
            )}
            <div
              className={"ai-finding stage-" + stage}
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="finding-icon">
                {stage === 2 ? (
                  <UserCircle aria-hidden="true" />
                ) : stage === 1 ? (
                  <GitDiff aria-hidden="true" />
                ) : (
                  <FileText aria-hidden="true" />
                )}
              </span>
              <div>
                <small>
                  {stage === 0
                    ? "01 / SOURCE CONTEXT"
                    : stage === 1
                      ? "02 / SUGGESTED FINDING"
                      : "03 / HUMAN REVIEW"}
                </small>
                <strong>
                  {stage === 0
                    ? sample === "FR"
                      ? "Two versions, one traceable case."
                      : "The approved source is missing."
                    : stage === 1
                      ? sample === "FR"
                        ? "Oil wording differs: colza → tournesol."
                        : "No approved German source. No comparison."
                      : sample === "FR"
                        ? "Ask the reviewer to resolve the changed wording."
                        : "Keep the case unresolved. Obtain approved copy."}
                </strong>
                <p>
                  {stage === 2
                    ? "Mira Vale · fictional reviewer. No print release is authorized."
                    : stage === 1
                      ? "The finding stays attached to its source context."
                      : "Dates, locale and version references stay visible."}
                </p>
              </div>
            </div>
          </div>
          <div className="family-summary">
            <div className="family-summary-head">
              <span>
                <ChartBar aria-hidden="true" />
                The whole proof family
              </span>
              <small>6 mapped variants · fixture status</small>
            </div>
            <div
              className="family-chart"
              role="img"
              aria-label="Six mapped variants: one wording change, one missing source, four not reviewed. These are fictional case counts, not performance metrics."
            >
              <span className="chart-changed" />
              <span className="chart-missing" />
              <span className="chart-unreviewed" />
              <span className="chart-unreviewed" />
              <span className="chart-unreviewed" />
              <span className="chart-unreviewed" />
            </div>
            <div className="chart-legend">
              <span>
                <i className="chart-changed" />
                <b>1</b> wording change
              </span>
              <span>
                <i className="chart-missing" />
                <b>1</b> missing source
              </span>
              <span>
                <i className="chart-unreviewed" />
                <b>4</b> not reviewed
              </span>
            </div>
          </div>
          <div className="ai-workspace-foot">
            <span>
              <LockKey aria-hidden="true" />
              AI proposes. Your reviewer decides.
            </span>
            <a href={"/demo/proofmap" + (sample === "DE" ? "?case=DE700" : "")}>
              Open this case <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
