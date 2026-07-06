/**
 * A short list of public, sourced facts about Anthropic, used sparingly on
 * the home page. Kept minimal and honest: no invented numbers, nothing that
 * isn't stated on Anthropic's own site. The focus of this page is Bar's fit,
 * not a company profile.
 */

export type AnthropicFact = { num: string; label: string };

export const ANTHROPIC_FACTS: AnthropicFact[] = [
  { num: "PBC", label: "A public benefit corporation, per anthropic.com" },
  { num: "Claude", label: "Sonnet, Opus, and Haiku, plus the Claude Agent SDK" },
  { num: "MCP", label: "Model Context Protocol, an open standard Bar builds servers against" },
  { num: "CLI", label: "Claude Code, an agentic coding tool Bar runs daily" },
];
