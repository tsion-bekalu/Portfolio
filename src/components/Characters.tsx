// Small decorative animated characters. Hidden from screen readers; static when reduced motion is on.
const s = { stroke: "#1F1B18", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function MiniGirl() {
  return (
    <svg viewBox="0 0 28 48" width="28" height="48" aria-hidden="true" {...s}>
      <rect className="leg leg-a fill-ink" x="9" y="33" width="4" height="13" rx="2" />
      <rect className="leg leg-b fill-ink" x="15" y="33" width="4" height="13" rx="2" />
      <g className="bob">
        <path d="M14 1 a4 4 0 1 1 0.1 0 Z M7 12 C6 24 9 27 14 27 C19 27 22 24 21 12 Z" className="fill-ink" />
        <path d="M8 20 H20 L22 36 H6 Z" className="fill-accent" />
        <circle cx="14" cy="13" r="7" className="fill-paper" />
        <path d="M7 12 C7 5 21 5 21 12 C17 8 11 8 7 12 Z" className="fill-ink" />
        <circle cx="11.5" cy="14" r=".8" className="fill-ink" /><circle cx="16.5" cy="14" r=".8" className="fill-ink" />
      </g>
    </svg>
  );
}

export function WalkLane() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative mx-auto h-14 max-w-6xl overflow-hidden px-5 md:px-8">
      <div className="absolute inset-x-5 bottom-0 top-0 md:inset-x-8">
        <div className="absolute inset-x-0 bottom-0 border-t-2 border-dashed border-accent/40" />
        <div className="patrol mb-[2px]"><MiniGirl /></div>
      </div>
    </div>
  );
}

export function Cat({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 36" aria-hidden="true" className={className} {...s}>
      <path className="tail" d="M10 30 C-2 30 -2 12 6 10" fill="none" strokeWidth="3" />
      <ellipse cx="22" cy="27" rx="14" ry="8" className="fill-accent" />
      <path d="M26 12 L28 3 L33 9 L38 3 L40 12 Z" className="fill-accent" />
      <circle cx="33" cy="16" r="8" className="fill-accent" />
      <circle cx="30" cy="15" r="1" className="fill-ink" /><circle cx="36" cy="15" r="1" className="fill-ink" />
      <path d="M31.5 19 Q33 20.5 34.5 19" fill="none" />
    </svg>
  );
}
