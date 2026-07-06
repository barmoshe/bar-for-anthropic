# bar-for-anthropic

A private, hand-built landing page for **Anthropic**: a job-application site that
positions **Bar Moshe** as a full-stack engineer who already builds daily with
Claude Code, the Claude Agent SDK, and MCP. The page itself is the proof: built
in Anthropic's own editorial visual language (warm cream `#FAF9F5`, ink
`#141413`, a serif + sans type mix, 8px-radius buttons, 24px-radius grain
cards).

The hero centerpiece is a hand-coded manuscript/open-book graphic (inline SVG,
`feTurbulence` grain, fixed seed) reframing Anthropic's warm-paper motif as
Bar's own story.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- DM Sans Variable (UI/sans) + Source Serif 4 Variable (editorial/serif), via
  `@fontsource-variable`
- GSAP ScrollTrigger for scroll entrances + the hero parallax
- Self-contained CSS design system (oklch tokens scoped to `.an-root`), no
  Tailwind

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # eslint + jsx-a11y gate
```

## Privacy

The page is `robots: { index: false, follow: false }` — a private shareable
link, not a public launch.
