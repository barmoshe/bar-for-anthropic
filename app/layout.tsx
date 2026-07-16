import type { Metadata } from "next";
import Script from "next/script";
import ScrollRestorer from "@/components/ScrollRestorer";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/source-serif-4";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bar-for-anthropic.vercel.app"),
  title: "Bar Moshe, for Anthropic",
  description:
    "I'm Bar, a full-stack engineer who builds with Claude Code, the Claude Agent SDK, and MCP every day. This page is one example.",
  // Private, shareable link. Keep it out of search indexes.
  robots: { index: false, follow: false },
  openGraph: {
    title: "Bar Moshe, for Anthropic.",
    description:
      "A full-stack engineer who builds with Claude Code and MCP every day, showing the work instead of describing it.",
    type: "website",
    siteName: "Bar Moshe × Anthropic",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bar Moshe, for Anthropic.",
    description: "A full-stack engineer who builds with Claude Code and MCP every day.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <Script
          src="https://bar-for-companies.vercel.app/track.js"
          data-bar-for-id="anthropic"
          strategy="afterInteractive"
        />
        <ScrollRestorer />
        {children}
      </body>
    </html>
  );
}
