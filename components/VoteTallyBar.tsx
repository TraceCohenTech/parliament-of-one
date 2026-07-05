import type { Session } from '@/lib/types';

export default function VoteTallyBar({ tally }: { tally: Session['tally'] }) {
  const total = tally.AYE + tally.NAY + tally.ABSTAIN;
  const pct = (n: number) => `${(n / total) * 100}%`;

  return (
    <div>
      <div className="flex w-full h-4 rounded-full overflow-hidden border border-paper/20">
        <div style={{ width: pct(tally.AYE) }} className="bg-aye h-full" />
        <div style={{ width: pct(tally.NAY) }} className="bg-nay h-full" />
        <div style={{ width: pct(tally.ABSTAIN) }} className="bg-abstain h-full" />
      </div>
      <div className="mt-3 flex justify-between font-mono text-xs text-paper/60">
        <span>{tally.AYE} AYE</span>
        <span>{tally.NAY} NAY</span>
        <span>{tally.ABSTAIN} ABSTAIN</span>
      </div>
    </div>
  );
}
