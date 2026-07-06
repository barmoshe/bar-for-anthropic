import type { CSSProperties } from "react";

/** Stroke icons for the four focus-area cards. Color via `color` (currentColor). */
export function FocusIcon({ kind }: { kind: "mcp" | "agent" | "fullstack" | "devops" }) {
  if (kind === "mcp") {
    // three nodes on a shared bus: an MCP server fanning out to tools
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="18" y="18" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="8" cy="8" r="4" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="40" cy="8" r="4" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="24" cy="40" r="4" stroke="currentColor" strokeWidth="2.5" />
        <path d="M12 11l7 7M36 11l-7 7M24 30v6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "agent") {
    // a terminal cursor / prompt, standing in for agentic CLI work
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="6" y="9" width="36" height="30" rx="5" stroke="currentColor" strokeWidth="2.5" />
        <path d="M14 19l7 5-7 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M25 29h9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "fullstack") {
    // stacked layers, front to back
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 6 4 16l20 10 20-10Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M4 24l20 10 20-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 32l20 10 20-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  // devops: a loop / cycle, for CI-CD and infra
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M10 20a14 14 0 0 1 24.8-8.8M38 28a14 14 0 0 1-24.8 8.8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M34 5v7h-7M14 43v-7h7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A four-point sparkle mark. Color via `color` on the element (currentColor fill). */
export function Sparkle({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg className={`an-spark ${className}`} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0c1.1 6.6 4.4 9.9 12 11-7.6 1.1-10.9 4.4-12 12-1.1-7.6-4.4-10.9-12-12 7.6-1.1 10.9-4.4 12-11Z"
        fill="currentColor"
      />
    </svg>
  );
}
