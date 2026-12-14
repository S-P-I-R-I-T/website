/**
 * The red Santa hat drawn over the emblem in winter (data-season on <html>). It shares the
 * emblem's 2160 viewBox, so it lines up when both fill the same square. The emblem under it is
 * /images/spirit-emblem-santa.svg, which has a gap cut where the hat sits.
 */
export function SantaHat() {
  return (
    <svg viewBox="0 0 2160 2160" aria-hidden="true" className="absolute inset-0 hidden size-full winter:block">
      <g transform="translate(392 1000) rotate(-8) scale(0.72)">
        <path fill="#c62828" d="M -170 -84 C -160 -170 -120 -250 -60 -300 C 0 -350 100 -362 158 -318 C 212 -276 236 -180 214 -84 Z" />
        <path fill="#a61e22" d="M -60 -300 C -40 -340 20 -372 80 -362 C 0 -382 -110 -372 -180 -332 C -212 -314 -232 -296 -240 -282 L -194 -262 C -182 -282 -160 -300 -125 -312 C -100 -320 -80 -314 -60 -300 Z" />
        <path fill="var(--hat-fur)" stroke="var(--hat-edge)" strokeWidth={8.33} d="M -195 -40 C -195 -76 -172 -90 -136 -90 L 162 -90 C 206 -90 226 -74 226 -40 C 226 -6 206 10 162 10 C 134 28 108 0 80 16 C 52 32 26 4 -2 18 C -30 32 -58 4 -86 16 C -114 30 -140 8 -160 4 C -186 0 -195 -14 -195 -40 Z" />
        <circle cx={-214} cy={-262} r={50} fill="var(--hat-fur)" stroke="var(--hat-edge)" strokeWidth={8.33} />
      </g>
    </svg>
  );
}
