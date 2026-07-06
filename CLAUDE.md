# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A private, single-page landing site: a job-application page from Bar Moshe to Anthropic, styled in Anthropic's editorial visual identity (warm cream `#FAF9F5`, ink `#141413`, serif + sans type mix). The page is intentionally `robots: { index: false, follow: false }` — a shareable link, not a public launch. Keep it that way.

## Commands

```bash
npm install
npm run dev      # dev server at http://localhost:3000 (Turbopack)
npm run build    # production build — CI gate, must pass
npm run lint     # eslint (next/core-web-vitals + typescript, incl. jsx-a11y)
```

There is no test suite. CI (`.github/workflows/ci.yml`) runs `npm run lint` and `npm run build` on every push to `main` and `claude/**` branches and on PRs; Vercel auto-deploys behind that gate, so both must pass before pushing.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript, Turbopack (`turbopack.root` is pinned in `next.config.ts` — don't remove it; a stray lockfile above the repo would break root inference)
- GSAP + ScrollTrigger for scroll entrances and the hero parallax (only in `AnthropicApp.tsx`)
- Hand-written CSS design system in `app/globals.css` — **no Tailwind, no CSS modules**
- Pure CSS/SVG for the manuscript centerpiece (no WebGL, no video); the grain texture is an SVG `feTurbulence` filter with a fixed integer `seed`, not random, so server and client markup match
- Path alias `@/*` maps to the repo root

## Architecture

The entire page is one client-component tree. `app/page.tsx` renders `components/AnthropicApp.tsx` (a `"use client"` component that owns all sections, nav, modal state, and every GSAP animation).

**Copy and content live in `lib/`, not in components.** This is the key separation:

- `lib/projects.ts` — portfolio tiles for the "Work" grid, pulled from `site/src/portfolio/data/portfolio.ts` in the bar_builds repo (nothing invented here)
- `lib/anthropicFacts.ts` — a short list of sourced, public facts about Anthropic, kept minimal and honest (no invented numbers)
- `lib/contact.ts` — email/WhatsApp/CV links and href builders (the brief modal composes prefilled messages through `buildWhatsAppHref`/`buildMailtoHref`)

Components:

- `AnthropicApp.tsx` — the page itself: hero, quote, facts, focus areas, experience + education, work, close, footer, mobile tab bar
- `ManuscriptGraphic.tsx` — the hero's centerpiece: an inline-SVG open-book/folded-letter shape with `feTurbulence` grain, reframing Anthropic's warm-paper motif as Bar's own story. All coordinates are rounded to 2 decimal places to avoid a hydration mismatch.
- `BriefModal.tsx` — the "Let's talk" dialog: focus trap, Escape to close, body scroll lock, composes prefilled WhatsApp/email messages
- `Decor.tsx` — small decorative SVGs (focus-area icons, the sparkle mark)

## Conventions

- **CSS**: everything is in `app/globals.css`, prefixed `an-`. Design tokens are oklch custom properties scoped to `.an-root`. New styles follow the existing section-banner comment structure.
- **Reduced motion is non-negotiable.** `globals.css` ends with a `prefers-reduced-motion` kill rule that flattens all CSS animation; JS-driven motion (GSAP entrances, magnetic buttons) is additionally guarded with `matchMedia` checks in `AnthropicApp.tsx`. Any new animation must die cleanly under both.
- **Accessibility**: decorative elements are `aria-hidden`; interactive things are real buttons/links; the lint gate includes jsx-a11y. The hero title splits words into spans but keeps real spaces between them so screen readers and copy-paste see separate words — preserve patterns like this.
- **Copy voice**: first-person, plain, factual, no hype, no em dashes, no years-of-experience claims. Anything factual about Anthropic belongs in `lib/anthropicFacts.ts` with a clear public source.
- `react-hooks/set-state-in-effect` is deliberately downgraded to a warning in `eslint.config.mjs` (effects legitimately read media-query state and start rAF loops); other lint errors are hard failures.
