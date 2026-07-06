export type Project = {
  name: string;
  blurb: string;
  tag: string;
  href: string;
  /** modular-grid accent: which token tints the tile */
  accent: "ink" | "paper" | "rule" | "moss";
  /** grid emphasis: feature tiles span two columns on desktop */
  span?: 2;
};

/**
 * Shipped, real, and public. Picked for an Applied/Platform Engineer
 * audience: agentic tooling and Claude Code first, then cross-language
 * systems work, then product delivery. Names, descriptions, and URLs are
 * pulled from site/src/portfolio/data/portfolio.ts, nothing invented here.
 */
export const PROJECTS: Project[] = [
  {
    name: "bar for companies",
    blurb:
      "A live gallery of my job-application sites. When I apply to a company, I first build it a one-page site in its own visual language, like this one. Built with Claude Code and Next.js; logos and screenshots are fetched and captured by scripts in the repo.",
    tag: "Built with Claude Code",
    href: "https://bar-for-companies.vercel.app",
    accent: "ink",
    span: 2,
  },
  {
    name: "Cross-language data processing service",
    blurb:
      "A single Temporal workflow that coordinates Go, Python, and TypeScript workers, each on its own task queue, to process data end-to-end. Featured on Temporal's Code Exchange, with a companion Medium write-up.",
    tag: "Backend · Durable workflows",
    href: "https://github.com/barmoshe/data-processing-service",
    accent: "paper",
  },
  {
    name: "MIDI GPT REST API",
    blurb:
      "A REST API merging technology and creativity, orchestrated with the Temporal SDK across Python, Go, and TypeScript, with an Express layer and OpenAI in the loop.",
    tag: "API · Multi-language",
    href: "https://temporal.io/code-exchange/cross-language-data-processing-service-with-temporal",
    accent: "rule",
  },
  {
    name: "Israelify",
    blurb:
      "A Spotify-style music app, built as a pair project during the Coding Academy bootcamp. React frontend paired with a Node.js and MongoDB backend, with a REST API, auth, middleware, and a custom logger.",
    tag: "Full-stack · Product",
    href: "https://github.com/Gal-Or/IsraelifyApp",
    accent: "moss",
  },
];
