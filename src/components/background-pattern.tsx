const LAYOUT = [
  ["kb-wallet", 26, 30, -10],
  ["kb-wallet", 26, 330, -10],
  ["kb-wallet", 326, 30, -10],
  ["kb-wallet", 326, 330, -10],
  ["kb-spark", 86, 22, 0, 0.62],
  ["kb-spark", 86, 322, 0, 0.62],
  ["kb-bolt", 126, 32, 12],
  ["kb-coin", 186, 34, -6],
  ["kb-card", 248, 26, 8],
  ["kb-card", 248, 326, 8],
  ["kb-lock", -8, 44, -6],
  ["kb-lock", 292, 44, -6],
  ["kb-transfer", 46, 94, -4],
  ["kb-spark", 140, 64, 0, 0.58],
  ["kb-clock", 104, 104, 9],
  ["kb-phone", 168, 92, 12],
  ["kb-note", 224, 104, -8],
  ["kb-coin", -14, 96, 6],
  ["kb-coin", 286, 96, 6],
  ["kb-card", 30, 166, 8],
  ["kb-card", 330, 166, 8],
  ["kb-bolt", 90, 174, -8],
  ["kb-lock", 148, 160, 10],
  ["kb-wallet", 212, 168, -12],
  ["kb-spark", -24, 156, 0, 0.6],
  ["kb-spark", 276, 156, 0, 0.6],
  ["kb-coin", 42, 256, 10],
  ["kb-phone", 102, 244, -10],
  ["kb-spark", 138, 214, 0, 0.6],
  ["kb-card", 166, 262, -6],
  ["kb-bolt", 200, 224, 10],
  ["kb-clock", 228, 256, 8],
  ["kb-transfer", -30, 202, 4],
  ["kb-transfer", 270, 202, 4],
  ["kb-note", -12, 268, -8],
  ["kb-note", 288, 268, -8],
] as const;

const DURATIONS = [5.4, 5.95, 6.5, 7.05, 7.6];

/** Recreates the source app's tiled, softly-animated doodle background. */
export function BackgroundPattern() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden text-foreground opacity-[0.08] dark:opacity-[0.07]"
    >
      <svg
        className="block h-[122%] w-[122%] origin-top-left scale-[0.82] sm:h-full sm:w-full sm:scale-100 xl:h-[91%] xl:w-[91%] xl:scale-110"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <g id="kb-wallet">
            <rect x={3} y={9} width={30} height={20} rx={4} />
            <path d="M22 16 h11 v6 h-11 a3 3 0 0 1 0 -6 z" />
            <circle cx={25.5} cy={19} r={1.2} />
          </g>
          <g id="kb-bolt">
            <path d="M20 4 L9 21 h7 l-3 13 14 -19 h-7 z" />
          </g>
          <g id="kb-coin">
            <circle cx={18} cy={18} r={13} />
            <path d="M13 11 v14 M23 11 v14 M13 11 L23 25 M11 16 h14 M11 20 h14" />
          </g>
          <g id="kb-card">
            <rect x={3} y={9} width={30} height={20} rx={3} />
            <path d="M3 15 h30 M8 23 h7" />
          </g>
          <g id="kb-lock">
            <rect x={8} y={16} width={20} height={15} rx={3} />
            <path d="M12 16 v-3 a6 6 0 0 1 12 0 v3" />
            <path d="M18 21 v4" />
          </g>
          <g id="kb-transfer">
            <path d="M10 13 h13 M19 9 l4 4 -4 4" />
            <path d="M26 23 h-13 M17 19 l-4 4 4 4" />
          </g>
          <g id="kb-clock">
            <circle cx={18} cy={18} r={13} />
            <path d="M18 10 v8 l6 3" />
          </g>
          <g id="kb-phone">
            <rect x={11} y={4} width={16} height={28} rx={4} />
            <path d="M16 8 h6 M17 28 h4" />
          </g>
          <g id="kb-note">
            <rect x={3} y={10} width={30} height={18} rx={3} />
            <circle cx={18} cy={19} r={4} />
          </g>
          <g id="kb-spark">
            <path d="M18 8 c1 6 3 8 9 9 -6 1 -8 3 -9 9 -1 -6 -3 -8 -9 -9 6 -1 8 -3 9 -9 z" />
          </g>
          <pattern id="kb-doodles" width={300} height={300} patternUnits="userSpaceOnUse">
            {LAYOUT.map(([glyph, x, y, rot, scale], i) => {
              const isSpark = glyph === "kb-spark";
              const s = scale ?? 1;
              const duration = DURATIONS[i % DURATIONS.length];
              const delay = -(i % 6) * 0.8;
              return (
                <use
                  key={i}
                  href={`#${glyph}`}
                  transform={`translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-18 -18)`}
                  className={isSpark ? "kb-float kb-spark-pulse" : "kb-float"}
                  style={{
                    // @ts-expect-error -- CSS custom properties
                    "--kb-dur": `${duration}s`,
                    "--kb-delay": `${delay}s`,
                    "--kb-dir": i % 2 === 0 ? "-1" : "1",
                  }}
                />
              );
            })}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#kb-doodles)" stroke="none" />
      </svg>
    </div>
  );
}
