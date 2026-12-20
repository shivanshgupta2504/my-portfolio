// The SG network monogram: the letters S and G drawn as lines, with orange
// nodes where a network would have them. The 3D hero (phase 4) will reuse
// logoShape so both versions match. app/icon.svg copies these coordinates by
// hand, so update it too if the shape changes.

type Point = [x: number, y: number];

const S: Point[] = [
  [16, 5], [13, 2], [5, 2], [2, 5], [2, 11], [5, 14],
  [13, 14], [16, 17], [16, 23], [13, 26], [5, 26], [2, 23],
];

const G: Point[] = [
  [38, 5], [35, 2], [27, 2], [24, 5], [24, 23], [27, 26],
  [35, 26], [38, 23], [38, 15], [31, 15],
];

export const logoShape = {
  viewBox: "-1 0 42 28",
  strokeWidth: 2,
  nodeRadius: 2.3,
  letters: [S, G],
  // Letter ends and the middle of the S. The amber middle node is where the
  // 3D version's pulses will start.
  nodes: [
    { at: [16, 5] as Point },
    { at: [2, 23] as Point },
    { at: [9, 14] as Point, highlight: true },
    { at: [38, 5] as Point },
    { at: [31, 15] as Point },
  ],
};

const toPoints = (points: Point[]) => points.map((p) => p.join(",")).join(" ");

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={logoShape.viewBox} className={className} aria-hidden="true" focusable="false">
      <g
        fill="none"
        className="stroke-foreground"
        strokeWidth={logoShape.strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {logoShape.letters.map((letter) => (
          <polyline key={toPoints(letter)} points={toPoints(letter)} />
        ))}
      </g>
      {logoShape.nodes.map(({ at, highlight }) => (
        <circle
          key={at.join(",")}
          cx={at[0]}
          cy={at[1]}
          r={logoShape.nodeRadius}
          className={highlight ? "fill-highlight" : "fill-accent"}
        />
      ))}
    </svg>
  );
}
