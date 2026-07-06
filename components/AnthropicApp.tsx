"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ManuscriptGraphic from "./ManuscriptGraphic";
import { Sparkle, FocusIcon } from "./Decor";
import BriefModal from "./BriefModal";
import { PROJECTS } from "@/lib/projects";
import { ANTHROPIC_FACTS } from "@/lib/anthropicFacts";
import { whatsappHref, mailtoHref, cvHref } from "@/lib/contact";

gsap.registerPlugin(ScrollTrigger);

const HERO_TITLE = "I build with Claude Code every day. I want to build here.";

const FOCUS_AREAS: {
  key: "mcp" | "agent" | "fullstack" | "devops";
  title: string;
  body: string;
}[] = [
  {
    key: "mcp",
    title: "Agentic tooling and MCP servers",
    body: "I build Claude Code and Codex plugins and MCP servers that give a model real tools to call, not just a chat window.",
  },
  {
    key: "agent",
    title: "Claude Code and Agent SDK product work",
    body: "I use Claude Code and the Claude Agent SDK as my primary way of building, daily, for real client work, not as a side experiment.",
  },
  {
    key: "fullstack",
    title: "Full-stack delivery",
    body: "React, Next.js, Node.js, and REST APIs, end to end: from a short brief to a deployed, working product.",
  },
  {
    key: "devops",
    title: "DevOps and infrastructure",
    body: "AWS, Docker, Kubernetes, Terraform, and CI/CD, from a hands-on workshop at Wix through day-to-day practice.",
  },
];

const EXPERIENCE = [
  {
    role: "Freelance AI Builder",
    org: "Independent",
    meta: "05/2026 – present",
    body: "Scoping client briefs and shipping MVPs in hours-to-days: web apps, landing pages, a production video-rendering pipeline, from intake to deploy.",
  },
  {
    role: "Software developer",
    org: "Joomsy",
    meta: "05/2025 – present · Israel",
    body: "Early-stage startup, team of five. Primary developer specializing in full-stack development and DevOps, with significant responsibilities across engineering and product.",
  },
  {
    role: "Customer Support Engineer",
    org: "Wochit",
    meta: "10/2021 – present",
    body: "Technical support for users of a cloud video editor at scale: troubleshooting issues and working with development teams to improve the product from user feedback.",
  },
];

const EDUCATION = [
  {
    role: "B.Sc. Computer Science",
    org: "Afeka College of Engineering",
    meta: "10/2020 – 08/2023",
    body: "Breadth from low-level assembly to .NET, plus operating systems, data structures, and algorithms.",
  },
  {
    role: "DevOps workshop",
    org: "Wix, Tel Aviv",
    meta: "",
    body: "Hands-on Amazon EKS, Kubernetes, and Terraform: cloud infrastructure, automation, and scalable deploys.",
  },
  {
    role: "FullStack Bootcamp",
    org: "Coding Academy",
    meta: "",
    body: "An intensive 16-session full-stack course: Node.js, React, MongoDB.",
  },
];

export default function AnthropicApp() {
  const [modalOpen, setModalOpen] = useState(false);
  const [navShown, setNavShown] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const open = () => setModalOpen(true);

  useEffect(() => {
    const onScroll = () => setNavShown(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".an-hero-title .an-word > span", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.04,
        delay: 0.08,
      });
      gsap.utils.toArray<HTMLElement>(".an-reveal").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      [".an-focus-card", ".an-tile"].forEach((card) => {
        gsap.from(card, {
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: card, start: "top 90%" },
        });
      });
      gsap.to(".an-manuscript", {
        y: -40,
        ease: "none",
        scrollTrigger: { trigger: ".an-hero", start: "top top", end: "bottom top", scrub: true },
      });
    }, rootRef);

    let detach: (() => void) | undefined;
    if (!matchMedia("(hover: none)").matches) {
      const mags = Array.from(rootRef.current?.querySelectorAll<HTMLElement>(".an-magnetic") ?? []);
      const onMove = (e: MouseEvent) => {
        const t = e.currentTarget as HTMLElement;
        const r = t.getBoundingClientRect();
        gsap.to(t, {
          x: (e.clientX - (r.left + r.width / 2)) * 0.2,
          y: (e.clientY - (r.top + r.height / 2)) * 0.25,
          duration: 0.3,
          ease: "power3.out",
        });
      };
      const onLeave = (e: MouseEvent) =>
        gsap.to(e.currentTarget as HTMLElement, { x: 0, y: 0, duration: 0.4, ease: "elastic.out(1, 0.4)" });
      mags.forEach((m) => {
        m.addEventListener("mousemove", onMove);
        m.addEventListener("mouseleave", onLeave);
      });
      detach = () =>
        mags.forEach((m) => {
          m.removeEventListener("mousemove", onMove);
          m.removeEventListener("mouseleave", onLeave);
        });
    }
    return () => {
      ctx.revert();
      detach?.();
    };
  }, []);

  return (
    <div className="an-root" ref={rootRef} dir="ltr" lang="en">
      <a className="an-skip" href="#main">
        Skip to content
      </a>

      <div className={`an-nav${navShown ? " is-shown" : ""}`} aria-hidden={!navShown}>
        <div className="an-nav-inner">
          <span className="an-mark">
            Bar Moshe
            <span className="an-mark-for">for Anthropic</span>
          </span>
          <nav className="an-nav-links" aria-label="Sections">
            <a href="#focus">Focus</a>
            <a href="#experience">Experience</a>
            <a href="#work">Work</a>
            <button className="an-btn an-btn--primary an-btn--sm an-magnetic" onClick={open} tabIndex={navShown ? 0 : -1}>
              Let&apos;s talk
            </button>
          </nav>
        </div>
      </div>

      {/* ===== Hero ===== */}
      <header className="an-hero">
        <div className="an-topbar">
          <span className="an-mark">
            <span className="an-wordmark">Bar Moshe</span>
            <span className="an-mark-for">for Anthropic</span>
          </span>
        </div>
        <div className="an-hero-grid">
          <div className="an-hero-copy">
            <p className="an-eyebrow an-reveal">A full-stack engineer, applying</p>
            <h1 className="an-hero-title">
              {/* real spaces between word spans: screen readers and copy-paste
                  must see separate words, not one glued string */}
              {HERO_TITLE.split(" ").map((w, i) => (
                <Fragment key={i}>
                  <span className="an-word">
                    <span>{w}</span>
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            <p className="an-hero-sub an-reveal">
              I&apos;m Bar. I ship deployed software in hours to days, and Claude Code, the
              Claude Agent SDK, and MCP are how I do it. This page is one example.
            </p>
            <div className="an-hero-cta an-reveal">
              <button className="an-btn an-btn--primary an-btn--lg an-magnetic" onClick={open}>
                Let&apos;s talk
              </button>
              <a className="an-btn an-btn--ghost" href={cvHref} download target="_blank" rel="noopener">
                Download CV
              </a>
              <a className="an-btn an-btn--ghost" href="#work">
                See the work →
              </a>
            </div>
          </div>
          <ManuscriptGraphic />
        </div>
        <div className="an-scrollcue" aria-hidden="true">
          <span />
        </div>
      </header>

      <main id="main">
        {/* ===== Pull quote / how I work ===== */}
        <section className="an-section an-section--quote" id="method" aria-label="How I work">
          <div className="an-wrap">
            <figure className="an-quote an-reveal">
              <blockquote className="an-quote-body">
                <p>
                  <strong>I build with AI agents on Claude Code every day.</strong> Not as a
                  demo, as how I get client work done: a short brief becomes a deployed site or
                  tool in hours, not weeks.
                </p>
                <p>
                  <strong>The model does the typing. I own the architecture, the taste, and the
                  last 10%.</strong> That includes the MCP servers and tool definitions that let
                  an agent do something real, not just talk about it.
                </p>
                <p>
                  <strong>This page itself is proof of the method.</strong> It was scoped,
                  built, and shipped the same way I&apos;d build anything else here.
                </p>
              </blockquote>
              <figcaption className="an-quote-cite">Bar Moshe</figcaption>
            </figure>
          </div>
        </section>

        {/* ===== Anthropic facts ===== */}
        <section className="an-section an-section--stats" aria-label="About Anthropic">
          <div className="an-wrap">
            <div className="an-stats">
              {ANTHROPIC_FACTS.map((f) => (
                <div className="an-stat an-reveal" key={f.num}>
                  <div className="an-stat-num">{f.num}</div>
                  <div className="an-stat-label">{f.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Focus areas ===== */}
        <section className="an-section an-section--focus" id="focus">
          <div className="an-wrap">
            <p className="an-eyebrow an-reveal">Where I&apos;d plug in</p>
            <h2 className="an-h2 an-reveal">Four places I already work.</h2>
            <p className="an-lead an-reveal">
              Mapped to what an Applied or Platform Engineer role at Anthropic looks like from
              the outside, and to what I actually do.
            </p>
            <div className="an-focus-grid">
              {FOCUS_AREAS.map((f) => (
                <div className="an-focus-card an-reveal" key={f.key}>
                  <span className="an-focus-icon" aria-hidden="true">
                    <FocusIcon kind={f.key} />
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Experience + education ===== */}
        <section className="an-section an-section--experience" id="experience">
          <div className="an-wrap">
            <p className="an-eyebrow an-reveal">Background</p>
            <h2 className="an-h2 an-reveal">Experience and education.</h2>
            <div className="an-exp-grid">
              <div>
                <p className="an-exp-heading">Experience</p>
                <ul className="an-exp-list">
                  {EXPERIENCE.map((e) => (
                    <li className="an-exp-item an-reveal" key={e.role + e.org}>
                      <h3>
                        {e.role}, {e.org}
                      </h3>
                      <span>{e.meta}</span>
                      <p>{e.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="an-edu-heading">Education and training</p>
                <ul className="an-edu-list">
                  {EDUCATION.map((e) => (
                    <li className="an-edu-item an-reveal" key={e.role + e.org}>
                      <h3>{e.role}</h3>
                      <span>
                        {e.org}
                        {e.meta ? ` · ${e.meta}` : ""}
                      </span>
                      <p>{e.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Selected work ===== */}
        <section className="an-section an-section--work" id="work">
          <div className="an-wrap">
            <p className="an-eyebrow an-reveal">Proof I can build</p>
            <h2 className="an-h2 an-reveal">Selected work, shipped.</h2>
          </div>
          <div className="an-grid an-wrap">
            {PROJECTS.map((p) => (
              <a
                key={p.name}
                className={`an-tile an-tile--${p.accent}${p.span === 2 ? " an-tile--wide" : ""}`}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="an-tile-tag">{p.tag}</span>
                <span className="an-tile-name">{p.name}</span>
                <span className="an-tile-blurb">{p.blurb}</span>
                <span className="an-tile-go" aria-hidden="true">
                  View ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* ===== Close ===== */}
        <section className="an-section an-section--close" id="contact">
          <Sparkle style={{ position: "absolute", top: "18%", left: "10%", width: 26, height: 26, color: "oklch(0.9 0.02 75)" }} />
          <div className="an-wrap an-close-inner">
            <p className="an-eyebrow an-eyebrow--onink an-reveal">The ask</p>
            <h2 className="an-h2 an-h2--invert an-reveal">I&apos;d like to build here. Let&apos;s talk.</h2>
            <p className="an-lead an-lead--invert an-reveal">
              This page took me an evening with Claude Code. Imagine what a quarter looks like.
            </p>
            <div className="an-close-cta an-reveal">
              <button className="an-btn an-btn--primary an-btn--lg an-magnetic" onClick={open}>
                Let&apos;s talk
              </button>
              <a className="an-btn an-btn--ghost-invert" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a className="an-btn an-btn--ghost-invert" href={mailtoHref}>
                Email
              </a>
              <a className="an-btn an-btn--ghost-invert" href={cvHref} download target="_blank" rel="noopener">
                Download CV
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="an-footer">
        <span>Bar Moshe · full-stack engineer</span>
        <span className="an-footer-links">
          <a href={mailtoHref}>Email</a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href="https://github.com/barmoshe" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </span>
        <span className="an-footer-note">Not affiliated with Anthropic.</span>
      </footer>

      {/* mobile-only: app-style bottom action bar */}
      <div className="an-tabbar">
        <a href="#work" className="an-tab">
          See the work
        </a>
        <a className="an-tab" href={whatsappHref} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <button className="an-btn an-btn--primary an-tab-cta" onClick={open}>
          Let&apos;s talk
        </button>
      </div>

      {modalOpen && <BriefModal onClose={() => setModalOpen(false)} />}
    </div>
  );
}
