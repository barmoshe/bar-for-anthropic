import { ImageResponse } from "next/og";

export const alt = "Bar Moshe, for Anthropic.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Shareable link preview card (WhatsApp / Slack / email). Cream + ink, editorial serif. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#FAF9F5",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 700, color: "#141413", fontFamily: "sans-serif", letterSpacing: "0.02em" }}>
          <span>BAR MOSHE</span>
          <span style={{ opacity: 0.6 }}>For Anthropic</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 400,
            letterSpacing: "-0.01em",
            lineHeight: 1.1,
            color: "#141413",
            maxWidth: 980,
          }}
        >
          I build with Claude Code every day. This site is one example.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 400, color: "#141413", fontFamily: "sans-serif" }}>
          <div style={{ display: "flex", width: 16, height: 16, borderRadius: 8, background: "#141413" }} />
          Full-stack engineer, applications and developer platform
        </div>
      </div>
    ),
    { ...size },
  );
}
