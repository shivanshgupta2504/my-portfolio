// The SG logo: a geometric S and G (built from circle arcs) on a dark rounded
// square, with a light S and an orange G. The letter paths are exported so the
// 3D hero (phase 4) can trace the same shapes. app/icon.svg copies these
// values by hand, so update it too if the shape changes.

// Letters in a 52.5 x 28 unit box. S: two stacked arcs, the bottom one a
// little larger, as in real type. G: a circle open at the top right, with a bar.
export const logoLetters = {
  s: "M12.82 2.77 A6.5 6.5 0 1 0 7.5 13 A7.5 7.5 0 1 1 1.36 24.8",
  g: "M48.4 4.1 A14 14 0 1 0 52.5 14 L40.5 14",
};

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="62" height="62" rx="15" strokeWidth={2} className="fill-surface stroke-line" />
      {/* Scales the letters to fit the square and centers them. */}
      <g
        transform="translate(11.5 21.1) scale(0.78)"
        fill="none"
        strokeWidth={6.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={logoLetters.s} className="stroke-foreground" />
        <path d={logoLetters.g} className="stroke-accent" />
      </g>
    </svg>
  );
}
