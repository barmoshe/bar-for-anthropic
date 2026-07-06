"use client";

/**
 * The hero's centerpiece: a reframing of Anthropic's warm-paper "manuscript"
 * panel motif as Bar's own story. An open-book/folded-letter shape rendered
 * in flat vector shapes, textured with a fixed-seed SVG feTurbulence grain
 * (cheap, no images). All coordinates are rounded to 2 decimal places so the
 * server-rendered and client-rendered markup match exactly (no hydration
 * mismatch). The turbulence seed is a fixed integer, not random, for the
 * same reason. Decorative: aria-hidden, the pull-quote text is real DOM.
 */
export default function ManuscriptGraphic() {
  return (
    <div className="an-manuscript">
      <div className="an-manuscript-panel">
        <svg
          className="an-manuscript-svg"
          viewBox="0 0 400 500"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <filter id="an-grain" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="2"
                seed="7"
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix in="noise" type="saturate" values="0" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.05" intercept="0" />
              </feComponentTransfer>
              <feComposite in2="SourceGraphic" operator="over" />
            </filter>
            <linearGradient id="an-paper-grad" x1="0" y1="0" x2="400" y2="500" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="oklch(0.93 0.024 78)" />
              <stop offset="1" stopColor="oklch(0.87 0.026 70)" />
            </linearGradient>
          </defs>

          {/* paper base */}
          <rect x="0" y="0" width="400" height="500" fill="url(#an-paper-grad)" />
          <rect x="0" y="0" width="400" height="500" filter="url(#an-grain)" opacity="0.6" />

          {/* the open-book / folded-letter shape: two leaves meeting at a
              center fold, the left leaf slightly recessed to read as a page
              turning toward the reader */}
          <path
            d="M40.00,90.00 L196.00,120.00 L196.00,430.00 L40.00,410.00 Z"
            fill="oklch(0.97 0.012 85 / 0.9)"
            stroke="oklch(0.3 0.01 80 / 0.35)"
            strokeWidth="1.5"
          />
          <path
            d="M360.00,90.00 L204.00,120.00 L204.00,430.00 L360.00,410.00 Z"
            fill="oklch(0.99 0.008 85 / 0.95)"
            stroke="oklch(0.3 0.01 80 / 0.35)"
            strokeWidth="1.5"
          />
          {/* center fold shadow */}
          <path
            d="M196.00,120.00 L204.00,120.00 L204.00,430.00 L196.00,430.00 Z"
            fill="oklch(0.3 0.01 80 / 0.18)"
          />

          {/* text lines on the left leaf, evoking handwritten manuscript rows */}
          {[152.00, 172.00, 192.00, 212.00, 232.00, 252.00].map((y, i) => (
            <rect
              key={`l-${y}`}
              x="60.00"
              y={y}
              width={i % 2 === 0 ? 108.00 : 92.00}
              height="4.00"
              rx="2.00"
              fill="oklch(0.3 0.01 80 / 0.22)"
            />
          ))}

          {/* text lines on the right leaf */}
          {[152.00, 172.00, 192.00, 212.00, 232.00].map((y, i) => (
            <rect
              key={`r-${y}`}
              x="224.00"
              y={y}
              width={i % 2 === 0 ? 112.00 : 96.00}
              height="4.00"
              rx="2.00"
              fill="oklch(0.3 0.01 80 / 0.22)"
            />
          ))}

          {/* a small ink mark / seal, bottom right, standing in for a signature */}
          <circle cx="318.00" cy="380.00" r="16.00" fill="oklch(0.62 0.07 40 / 0.85)" />
          <path
            d="M310.00,380.00 L316.00,386.00 L328.00,372.00"
            stroke="oklch(0.99 0.01 85)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>

        <div className="an-manuscript-quote">
          <p>I build with Claude Code every day. This site is one example.</p>
        </div>
      </div>
    </div>
  );
}
