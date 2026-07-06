import type { Session, Vote } from '@/lib/types';

const VOTE_COLOR: Record<Vote, string> = {
  AYE: '#2E9E5B',
  NAY: '#C9432F',
  ABSTAIN: '#D9A441',
};

const VIEW_W = 300;
const VIEW_H = 170;
const CENTER_X = VIEW_W / 2;
const CENTER_Y = VIEW_H - 12;

/**
 * Small, static (no interactivity, no tooltips) hemicycle for session cards.
 * Server component — renders pure SVG at build time.
 */
export default function MiniHemicycle({ session }: { session: Session }) {
  const total = session.seats.length;
  const arcs = total > 30 ? 4 : 3;
  const weights =
    arcs === 4 ? [0.16, 0.22, 0.28, 0.34] : [0.24, 0.33, 0.43];
  const counts = weights.map((w) => Math.round(w * total));
  let drift = total - counts.reduce((a, b) => a + b, 0);
  let i = counts.length - 1;
  while (drift !== 0) {
    counts[i] += drift > 0 ? 1 : -1;
    drift += drift > 0 ? -1 : 1;
    i = (i - 1 + counts.length) % counts.length;
  }

  const voteBySeat = new Map(session.votes.map((v) => [v.seat, v.vote]));

  const dots: { x: number; y: number; vote: Vote }[] = [];
  let cursor = 0;
  const minRadius = 42;
  const maxRadius = 130;

  counts.forEach((count, arcIndex) => {
    const radius = minRadius + ((maxRadius - minRadius) * arcIndex) / (arcs - 1);
    const arcSeats = session.seats.slice(cursor, cursor + count);
    cursor += count;
    arcSeats.forEach((seat, idxInArc) => {
      const padding = 8;
      const usable = 180 - padding * 2;
      const t = arcSeats.length === 1 ? 0.5 : idxInArc / (arcSeats.length - 1);
      const angleDeg = 180 - padding - t * usable;
      const angleRad = (angleDeg * Math.PI) / 180;
      dots.push({
        x: CENTER_X + radius * Math.cos(angleRad),
        y: CENTER_Y - radius * Math.sin(angleRad),
        vote: voteBySeat.get(seat.name) ?? 'ABSTAIN',
      });
    });
  });

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="w-full h-auto"
      role="img"
      aria-label={`Seating chart of the ${total}-seat parliament, colored by final vote`}
    >
      <line
        x1={CENTER_X - 142}
        y1={CENTER_Y}
        x2={CENTER_X + 142}
        y2={CENTER_Y}
        stroke="#F2ECE0"
        strokeOpacity={0.12}
      />
      {dots.map((d, idx) => (
        <circle key={idx} cx={d.x} cy={d.y} r={3.2} fill={VOTE_COLOR[d.vote]} />
      ))}
    </svg>
  );
}
