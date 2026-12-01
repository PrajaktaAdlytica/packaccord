import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  CaretDown,
  Cube,
  Scan,
  FileMagnifyingGlass,
  GlobeHemisphereWest,
  Stack,
  ClockCounterClockwise,
  BookOpen,
  Flask,
  Buildings,
  EnvelopeSimple,
  ShieldCheck,
  SignIn,
  ChatCircleText,
  UserCircle,
  List,
  X,
  Play,
  Pause,
  FileText,
  PersonArmsSpread,
  LockKey,
} from "@phosphor-icons/react";

export const moduleIcons = [
  FileMagnifyingGlass,
  GlobeHemisphereWest,
  Stack,
  ClockCounterClockwise,
];
export function ModuleGlyph({ index, ...props }) {
  const Icon = moduleIcons[index];
  return <Icon aria-hidden="true" {...props} />;
}
function Wordmark() {
  return (
    <a className="brand" href="/" aria-label="PackAccord home">
      <img src="/brand/mark-color.svg" alt="" />
      PackAccord
    </a>
  );
}
const resources = [
  ["Resources", "Guides for a more traceable review.", "/resources", BookOpen],
  [
    "Evaluation protocol",
    "Agree what a useful pilot should prove.",
    "/resources/evaluation-protocol",
    Flask,
  ],
  [
    "Review & data",
    "Understand the human review boundary.",
    "/trust",
    ShieldCheck,
  ],
  ["Company", "The thinking behind PackAccord.", "/about", Buildings],
];
export function Header({ modules }) {
  const [mobile, setMobile] = useState(false),
    [panel, setPanel] = useState(null);
  const header = useRef(null),
    triggers = useRef({}),
    timer = useRef(null),
    hoverOpened = useRef(null);
  const cancelTimer = () => clearTimeout(timer.current);
  const close = () => {
    cancelTimer();
    setPanel(null);
    setMobile(false);
  };
  useEffect(() => {
    const outside = (e) => {
      if (!header.current?.contains(e.target)) close();
    };
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      clearTimeout(timer.current);
    };
  }, []);
  function enter(name, event) {
    cancelTimer();
    if (
      event.pointerType === "mouse" &&
      matchMedia("(min-width: 1051px)").matches
    )
      timer.current = setTimeout(() => {
        hoverOpened.current = name;
        setPanel(name);
      }, 130);
  }
  function leave() {
    cancelTimer();
    if (!header.current?.contains(document.activeElement))
      timer.current = setTimeout(() => setPanel(null), 220);
  }
  function escape(e) {
    if (e.key !== "Escape") return;
    cancelTimer();
    if (panel) {
      triggers.current[panel]?.focus();
      setPanel(null);
    } else if (mobile) {
      setMobile(false);
      triggers.current.mobile?.focus();
    }
  }
  function trigger(name, title, Icon) {
    return (
      <button
        ref={(el) => (triggers.current[name] = el)}
        className="nav-trigger"
        aria-expanded={panel === name}
        aria-controls={"nav-" + name}
        onPointerEnter={(e) => enter(name, e)}
        onClick={(event) => {
          cancelTimer();
          const pinHover = event.detail > 0 && hoverOpened.current === name;
          hoverOpened.current = null;
          setPanel(panel === name && !pinHover ? null : name);
        }}
      >
        <Icon aria-hidden="true" />
        {title}
        <CaretDown className="caret" aria-hidden="true" />
      </button>
    );
  }
  return (
    <header
      ref={header}
      className="site-header"
      onKeyDown={escape}
      onPointerLeave={leave}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          cancelTimer();
          setPanel(null);
          setMobile(false);
        }
      }}
    >
      <div className="nav-shell">
        <Wordmark />
        <nav
          id="primary-navigation"
          className={"primary-navigation " + (mobile ? "is-open" : "")}
          aria-label="Main navigation"
          data-lenis-prevent
          onClick={(e) => {
            if (e.target.closest("a")) close();
          }}
        >
          <div className="nav-disclosure">
            {trigger("products", "Products", Cube)}
            {panel === "products" && (
              <div
                id="nav-products"
                className="mega-panel"
                onPointerEnter={cancelTimer}
              >
                <div className="mega-main">
                  <div className="mega-heading">
                    <small>ONE CONNECTED REVIEW RECORD</small>
                    <a href="/platform">
                      Platform overview <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                  <div className="mega-links">
                    {modules.map((m, i) => (
                      <a href={"/products/" + m[2]} key={m[2]}>
                        <span className={"icon-tile tone-" + i}>
                          <ModuleGlyph index={i} />
                        </span>
                        <span>
                          <strong>{m[0]}</strong>
                          <small>{m[1]}</small>
                        </span>
                        <ArrowUpRight
                          className="link-arrow"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
                <a className="mega-feature" href="/demo/proofmap">
                  <small>TRY THE FICTIONAL CASE</small>
                  <img src="/assets/proofmap.webp" alt="" />
                  <strong>
                    One word.
                    <br />A different proof.
                  </strong>
                  <span>
                    Open the workbench <ArrowRight aria-hidden="true" />
                  </span>
                </a>
                <div className="mega-bottom">
                  <span>
                    <UserCircle aria-hidden="true" /> Evidence first. Human
                    decision last.
                  </span>
                  <a href="/#ai-assistance">
                    See how AI could help <ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
          <a
            className="nav-link"
            href="/#ai-assistance"
            onPointerEnter={() => {
              cancelTimer();
              setPanel(null);
            }}
          >
            <Scan aria-hidden="true" />
            AI workflow
          </a>
          <a
            className="nav-link"
            href="/evaluation"
            onPointerEnter={() => {
              cancelTimer();
              setPanel(null);
            }}
          >
            <Flask aria-hidden="true" />
            Evaluation
          </a>
          <div className="nav-disclosure">
            {trigger("resources", "Explore", BookOpen)}
            {panel === "resources" && (
              <div
                id="nav-resources"
                className="mega-panel resources-panel"
                onPointerEnter={cancelTimer}
              >
                <div className="mega-main">
                  <div className="mega-heading">
                    <small>GET TO KNOW THE WORKFLOW</small>
                    <a href="/solutions">
                      Use cases <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                  <div className="mega-links">
                    {resources.map(([name, description, href, Icon]) => (
                      <a href={href} key={href}>
                        <span className="icon-tile">
                          <Icon aria-hidden="true" />
                        </span>
                        <span>
                          <strong>{name}</strong>
                          <small>{description}</small>
                        </span>
                        <ArrowUpRight
                          className="link-arrow"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="mega-bottom">
                  <a href="/research-notes">
                    <BookOpen aria-hidden="true" /> Explore the research notes
                  </a>
                  <a href="/contact">
                    Start a conversation <ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
          <div className="mobile-nav-actions">
            <a className="nav-link" href="/sign-in">
              <SignIn aria-hidden="true" />
              Sign in
            </a>
            <a className="button" href="/request-pilot">
              <ChatCircleText aria-hidden="true" />
              Discuss a pilot
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </nav>
        <div className="nav-actions">
          <a className="nav-signin" href="/sign-in">
            <SignIn aria-hidden="true" />
            Sign in
          </a>
          <a className="button nav-cta" href="/request-pilot">
            Discuss a pilot
            <span className="button-arrow">
              <ArrowUpRight aria-hidden="true" />
            </span>
          </a>
          <button
            ref={(el) => (triggers.current.mobile = el)}
            className="nav-menu-button"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-controls="primary-navigation"
            aria-expanded={mobile}
            onClick={() => {
              setMobile(!mobile);
              setPanel(null);
            }}
          >
            {mobile ? <X aria-hidden="true" /> : <List aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
const footerGroups = [
  [
    "Explore",
    [
      ["AI workflow", "/#ai-assistance", Scan],
      ["Use cases", "/solutions", Stack],
      ["Evaluation", "/evaluation", Flask],
      ["Resources", "/resources", BookOpen],
      ["Open the demo", "/demo/proofmap", Play],
    ],
  ],
  [
    "Company",
    [
      ["About PackAccord", "/about", Buildings],
      ["Contact", "/contact", EnvelopeSimple],
      ["Review & data", "/trust", ShieldCheck],
      ["Research notes", "/research-notes", FileText],
    ],
  ],
];
export function Footer({ motion, setMotion, modules }) {
  return (
    <footer className="site-footer">
      <div className="footer-invitation">
        <div>
          <div className="eyebrow">
            <ChatCircleText aria-hidden="true" /> LET’S START WITH YOUR NEXT
            PROOF
          </div>
          <h2>
            Good evidence.
            <br />
            <em>Better conversations.</em>
          </h2>
        </div>
        <div className="footer-invite-actions">
          <a className="button secondary" href="/request-pilot">
            <ChatCircleText aria-hidden="true" />
            Discuss an evaluation
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="footer-secondary" href="/demo/proofmap">
            <Play aria-hidden="true" />
            Explore the fictional demo
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="footer-directory">
        <div className="footer-identity">
          <Wordmark />
          <p>
            Every change has a source.
            <br />
            Every release has a reviewer.
          </p>
          <a className="footer-principle" href="/trust">
            <span className="icon-tile">
              <UserCircle aria-hidden="true" />
            </span>
            <span>
              <strong>Human decisions, always.</strong>
              <small>Read our review principles</small>
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <span className="preview-label">
            <span />
            Concept preview · fictional data
          </span>
        <div className="company-details"><strong>PackAccord · Czechia</strong><address>Pivovarnická 166/17<br />180 00  Praha<br />CZECHIA</address><span aria-disabled="true">hello@packaccord.com</span><a href="/news">News &amp; announcements ↗</a></div>
        </div>

        <nav aria-label="Footer products">
          <h3>The platform</h3>
          {modules.map((m, i) => (
            <a href={"/products/" + m[2]} key={m[2]}>
              <ModuleGlyph index={i} />
              {m[0]}
              <ArrowUpRight className="footer-link-arrow" aria-hidden="true" />
            </a>
          ))}
          <a href="/platform">
            <Cube aria-hidden="true" />
            Platform overview
            <ArrowUpRight className="footer-link-arrow" aria-hidden="true" />
          </a>
        </nav>
        {footerGroups.map(([label, links]) => (
          <nav key={label} aria-label={"Footer " + label.toLowerCase()}>
            <h3>{label}</h3>
            {links.map(([name, href, Icon]) => (
              <a key={href} href={href}>
                <Icon aria-hidden="true" />
                {name}
                <ArrowUpRight
                  className="footer-link-arrow"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>
        ))}
      </div>
      <div className="footer-end">
        <span>© 2026 PackAccord</span>
        <div className="footer-legal">
          <a href="/privacy">
            <LockKey aria-hidden="true" />
            Privacy
          </a>
          <a href="/terms">
            <FileText aria-hidden="true" />
            Terms
          </a>
          <a href="/accessibility">
            <PersonArmsSpread aria-hidden="true" />
            Accessibility
          </a>
        </div>
        <div className="footer-controls">
          <button aria-pressed={!motion} onClick={() => setMotion(!motion)}>
            {motion ? (
              <Pause aria-hidden="true" />
            ) : (
              <Play aria-hidden="true" />
            )}
            Motion {motion ? "on" : "off"}
          </button>
          <a href="#main" aria-label="Back to top">
            <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
