'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Session, Vote } from '@/lib/types';

const VOTE_COLOR: Record<Vote, string> = {
  AYE: '#2E9E5B',
  NAY: '#C9432F',
  ABSTAIN: '#D9A441',
};

type SeatPoint = {
  name: string;
  x: number;
  y: number;
  vote: Vote;
  reason: string;
  changed_mind: boolean;
  charter: string;
};

const VIEW_W = 1000;
const VIEW_H = 560;
const CENTER_X = VIEW_W / 2;
const CENTER_Y = VIEW_H - 40;

function buildLayout(session: Session): SeatPoint[] {
  const total = session.seats.length;
  const arcs = 4;
  // distribute seats across arcs, more seats on outer arcs
  const weights = [0.16, 0.22, 0.28, 0.34];
  const counts = weights.map((w) => Math.round(w * total));
  // fix rounding drift
  let drift = total - counts.reduce((a, b) => a + b, 0);
  let i = counts.length - 1;
  while (drift !== 0) {
    counts[i] += drift > 0 ? 1 : -1;
    drift += drift > 0 ? -1 : 1;
    i = (i - 1 + counts.length) % counts.length;
  }

  const voteBySeat = new Map(session.votes.map((v) => [v.seat, v]));
  const seatMeta = new Map(session.seats.map((s) => [s.name, s]));

  const points: SeatPoint[] = [];
  let cursor = 0;
  const minRadius = 130;
  const maxRadius = 430;

  counts.forEach((count, arcIndex) => {
    const radius = minRadius + ((maxRadius - minRadius) * arcIndex) / (arcs - 1);
    const arcSeats = session.seats.slice(cursor, cursor + count);
    cursor += count;

    arcSeats.forEach((seat, idxInArc) => {
      // spread across a 180deg semicircle, with small padding at the ends
      const padding = 8; // degrees
      const usable = 180 - padding * 2;
      const t = arcSeats.length === 1 ? 0.5 : idxInArc / (arcSeats.length - 1);
      const angleDeg = 180 - padding - t * usable; // 180 (left) -> 0 (right)
      const angleRad = (angleDeg * Math.PI) / 180;
      const x = CENTER_X + radius * Math.cos(angleRad);
      const y = CENTER_Y - radius * Math.sin(angleRad);

      const vote = voteBySeat.get(seat.name);
      const meta = seatMeta.get(seat.name);
      points.push({
        name: seat.name,
        x,
        y,
        vote: vote?.vote ?? 'ABSTAIN',
        reason: vote?.reason ?? '',
        changed_mind: vote?.changed_mind ?? false,
        charter: [meta?.values, meta?.stake].filter(Boolean).join(' — '),
      });
    });
  });

  return points;
}

export default function Hemicycle({ session }: { session: Session }) {
  const points = useMemo(() => buildLayout(session), [session]);
  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [counts, setCounts] = useState({ AYE: 0, NAY: 0, ABSTAIN: 0 });

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const target = session.tally;
    const duration = 900;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setCounts({
        AYE: Math.round(target.AYE * p),
        NAY: Math.round(target.NAY * p),
        ABSTAIN: Math.round(target.ABSTAIN * p),
      });
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mounted, session.tally]);

  const selectedPoint = points.find((p) => p.name === selected) ?? null;

  return (
    <div className="w-full">
      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="w-full h-auto"
          role="img"
          aria-label="Semicircular seating chart of the 40-seat parliament, colored by final vote"
        >
          <line
            x1={CENTER_X - 460}
            y1={CENTER_Y}
            x2={CENTER_X + 460}
            y2={CENTER_Y}
            stroke="#F2ECE0"
            strokeOpacity={0.12}
          />
          {points.map((p, i) => {
            const isSelected = selected === p.name;
            const delayMs = i * 22;
            return (
              <g
                key={p.name}
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'scale(1)' : 'scale(0.4)',
                  transformOrigin: `${p.x}px ${p.y}px`,
                  transition: `opacity 0.45s ease ${delayMs}ms, transform 0.45s cubic-bezier(0.2,0.8,0.3,1) ${delayMs}ms`,
                }}
              >
                {p.changed_mind && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={9}
                    fill="none"
                    stroke={VOTE_COLOR[p.vote]}
                    strokeWidth={1.5}
                    className="animate-pulsering"
                  />
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isSelected ? 8.5 : 6.5}
                  fill={VOTE_COLOR[p.vote]}
                  stroke={isSelected ? '#F2ECE0' : 'none'}
                  strokeWidth={isSelected ? 2 : 0}
                  className="cursor-pointer transition-[r]"
                  onClick={() => setSelected(selected === p.name ? null : p.name)}
                  onTouchStart={() => setSelected(p.name)}
                >
                  <title>{`${p.name} — ${p.vote}`}</title>
                </circle>
              </g>
            );
          })}
        </svg>

        {selectedPoint && (
          <div
            className="absolute left-1/2 -translate-x-1/2 bottom-2 sm:bottom-4 w-[min(92%,420px)] rounded-lg border border-paper/25 bg-ink/95 backdrop-blur px-4 py-3 shadow-2xl"
            role="dialog"
            aria-label={`Details for ${selectedPoint.name}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-paper/60">Seat</p>
                <p className="font-serif text-lg leading-tight">{selectedPoint.name}</p>
              </div>
              <span
                className="font-mono text-xs px-2 py-1 rounded shrink-0"
                style={{
                  color: VOTE_COLOR[selectedPoint.vote],
                  border: `1px solid ${VOTE_COLOR[selectedPoint.vote]}`,
                }}
              >
                {selectedPoint.vote}
              </span>
            </div>
            {selectedPoint.charter && (
              <p className="mt-2 text-sm text-paper/80">{selectedPoint.charter}</p>
            )}
            {selectedPoint.reason && (
              <p className="mt-2 text-sm text-paper/70 italic">&ldquo;{selectedPoint.reason}&rdquo;</p>
            )}
            {selectedPoint.changed_mind && (
              <p className="mt-2 text-xs font-mono text-wire">changed position during debate</p>
            )}
            <button
              onClick={() => setSelected(null)}
              className="mt-3 font-mono text-[10px] uppercase tracking-widest text-paper/50 hover:text-paper"
            >
              Close
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 font-mono text-center">
        <div>
          <p className="text-3xl sm:text-4xl font-bold text-aye tabular-nums">{counts.AYE}</p>
          <p className="text-xs uppercase tracking-widest text-paper/60">Aye</p>
        </div>
        <div>
          <p className="text-3xl sm:text-4xl font-bold text-nay tabular-nums">{counts.NAY}</p>
          <p className="text-xs uppercase tracking-widest text-paper/60">Nay</p>
        </div>
        <div>
          <p className="text-3xl sm:text-4xl font-bold text-abstain tabular-nums">{counts.ABSTAIN}</p>
          <p className="text-xs uppercase tracking-widest text-paper/60">Abstain</p>
        </div>
      </div>
    </div>
  );
}
