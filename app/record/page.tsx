import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import session from '@/data/session.json';
import type { Session } from '@/lib/types';

const data = session as Session;

const nayVotes = data.votes.filter((v) => v.vote === 'NAY' && v.failure_prediction);

export default function RecordPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-6 pt-16 pb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-3">
            The Parliamentary Record
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl mb-2">{data.question}</h1>
          <p className="text-paper/60 text-sm font-mono">
            {data.date} &middot; Motion filed on behalf of {data.decider}
          </p>
        </section>

        {/* Motion + rivals + assumptions */}
        <section className="max-w-4xl mx-auto px-6 py-8 border-t border-paper/10">
          <p className="font-mono text-xs uppercase tracking-widest text-wire mb-4">Primary Motion</p>
          <p className="font-serif text-xl leading-relaxed mb-8">{data.motion.primary}</p>

          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-3">Rival Motions</p>
          <ul className="space-y-2 mb-8">
            {data.motion.rivals.map((r, i) => (
              <li key={i} className="text-paper/75 text-sm border-l-2 border-paper/20 pl-4">
                {r}
              </li>
            ))}
          </ul>

          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-3">
            Stated Assumptions
          </p>
          <ul className="space-y-2">
            {data.motion.assumptions.map((a, i) => (
              <li key={i} className="text-paper/60 text-sm">
                &bull; {a}
              </li>
            ))}
          </ul>
        </section>

        {/* Factions */}
        <section className="max-w-5xl mx-auto px-6 py-12 border-t border-paper/10">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-6">The Factions</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.factions.map((f) => (
              <div key={f.name} className="border border-paper/15 rounded-sm p-6">
                <p className="font-serif text-xl mb-1">{f.name}</p>
                <p className="text-xs font-mono text-wire mb-4">Speaker: {f.speaker}</p>
                <p className="text-sm text-paper/75 leading-relaxed mb-4">{f.core_argument}</p>
                <div className="flex flex-wrap gap-2">
                  {f.members.map((m) => (
                    <span
                      key={m}
                      className="text-[11px] font-mono px-2 py-1 rounded-full border border-paper/20 text-paper/60"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Disputed facts + fact check */}
        <section className="max-w-4xl mx-auto px-6 py-12 border-t border-paper/10">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-4">Disputed Facts</p>
          <ul className="space-y-2 mb-10">
            {data.disputed_facts.map((d, i) => (
              <li key={i} className="text-sm text-paper/75 border-l-2 border-abstain/60 pl-4">
                {d}
              </li>
            ))}
          </ul>

          {data.fact_check && (
            <div className="border-2 border-paper/25 rounded-sm p-6 sm:p-8 bg-paper/[0.03]">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50 mb-4">
                Ruling of the Fact-Check Referee
              </p>
              <p className="font-serif text-base leading-relaxed">{data.fact_check}</p>
            </div>
          )}
        </section>

        {/* Cross-examination */}
        <section className="max-w-5xl mx-auto px-6 py-12 border-t border-paper/10">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-6">
            Cross-Examination
          </p>
          <div className="space-y-8 mb-14">
            {data.rebuttals.map((r) => (
              <div key={r.faction} className="border border-paper/15 rounded-sm p-6">
                <p className="font-serif text-lg mb-2">{r.faction}</p>
                <p className="text-sm text-paper/60 italic mb-4">Concession: {r.concession}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {r.rebuttals.map((rb, i) => (
                    <div
                      key={i}
                      className={
                        rb.their_argument === 'survives'
                          ? 'border border-wire/50 rounded-sm p-4'
                          : 'border border-paper/20 rounded-sm p-4 bg-paper/[0.02]'
                      }
                    >
                      <p className="text-xs font-mono uppercase tracking-widest mb-2 text-paper/50">
                        vs. {rb.target_faction}
                      </p>
                      <p
                        className={
                          rb.their_argument === 'falls'
                            ? 'text-sm text-paper/60 line-through decoration-paper/40'
                            : 'text-sm text-paper/85'
                        }
                      >
                        {rb.rebuttal}
                      </p>
                      <p
                        className={
                          'mt-3 text-[11px] font-mono uppercase tracking-widest ' +
                          (rb.their_argument === 'survives' ? 'text-wire' : 'text-paper/40')
                        }
                      >
                        argument {rb.their_argument}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-6">
            Fallen Arguments — A Graveyard
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.rebuttals.flatMap((r) =>
              r.rebuttals
                .filter((rb) => rb.their_argument === 'falls')
                .map((rb, i) => (
                  <div
                    key={`${r.faction}-${i}`}
                    className="relative border-2 border-paper/25 rounded-t-full rounded-b-sm px-6 pt-8 pb-5 bg-paper/[0.02] text-center"
                  >
                    <p className="font-serif text-sm text-paper/50 mb-2">R.I.P.</p>
                    <p className="text-sm text-paper/55 line-through decoration-paper/40 leading-relaxed">
                      {rb.rebuttal}
                    </p>
                    <p className="mt-3 text-[10px] font-mono uppercase tracking-widest text-paper/40">
                      argued by {r.faction} against {rb.target_faction}
                    </p>
                  </div>
                ))
            )}
          </div>
        </section>

        {/* Amendments + whip's report */}
        <section className="max-w-4xl mx-auto px-6 py-12 border-t border-paper/10">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-4">Amendments</p>
          <ul className="space-y-4 mb-10">
            {data.amendments.map((a, i) => (
              <li key={i} className="border-l-2 border-wire/60 pl-4">
                <p className="text-xs font-mono text-wire mb-1">{a.faction}</p>
                <p className="text-sm text-paper/80 leading-relaxed">{a.amendment}</p>
              </li>
            ))}
          </ul>

          <div className="border border-paper/25 rounded-sm p-6 sm:p-8 mb-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50 mb-4">
              The Whip&rsquo;s Report
            </p>
            <p className="text-sm text-paper/80 leading-relaxed">{data.final.deal_summary}</p>
          </div>

          <div className="border-2 border-abstain/60 rounded-sm p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-abstain mb-4">
              Strangest Coalition
            </p>
            <p className="text-sm text-paper/85 leading-relaxed">{data.final.strange_coalition}</p>
          </div>
        </section>

        {/* Roll call table */}
        <section className="max-w-5xl mx-auto px-6 py-12 border-t border-paper/10">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-6">Full Roll Call</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-widest text-paper/50 border-b border-paper/15">
                  <th className="py-2 pr-4">Seat</th>
                  <th className="py-2 pr-4">Vote</th>
                  <th className="py-2">Reason</th>
                </tr>
              </thead>
              <tbody>
                {data.votes.map((v) => (
                  <tr key={v.seat} className="border-b border-paper/10 align-top">
                    <td className="py-3 pr-4 whitespace-nowrap font-serif">
                      {v.seat}
                      {v.changed_mind && (
                        <span className="ml-2 text-[10px] font-mono uppercase text-wire align-middle">
                          switched
                        </span>
                      )}
                    </td>
                    <td className="py-3 pr-4 whitespace-nowrap">
                      <span
                        className={
                          'font-mono text-xs px-2 py-1 rounded ' +
                          (v.vote === 'AYE'
                            ? 'text-aye border border-aye'
                            : v.vote === 'NAY'
                            ? 'text-nay border border-nay'
                            : 'text-abstain border border-abstain')
                        }
                      >
                        {v.vote}
                      </span>
                    </td>
                    <td className="py-3 text-paper/75">{v.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Early warning checklist */}
        <section className="max-w-4xl mx-auto px-6 py-12 border-t border-paper/10">
          <div className="border-2 border-nay/60 rounded-sm p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-nay mb-4">
              Early-Warning Checklist
            </p>
            <ul className="space-y-3">
              {nayVotes.map((v) => (
                <li key={v.seat} className="text-sm text-paper/80 leading-relaxed">
                  <span className="font-mono text-xs text-nay">{v.seat}: </span>
                  {v.failure_prediction}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Opening statements accordion */}
        <section className="max-w-4xl mx-auto px-6 py-12 border-t border-paper/10">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-6">
            Opening Statements ({data.openings.length})
          </p>
          <div className="space-y-2">
            {data.openings.map((o) => (
              <details key={o.seat} className="border border-paper/15 rounded-sm px-4 py-3 group">
                <summary className="cursor-pointer font-serif text-base flex items-center justify-between gap-4 list-none">
                  <span>{o.seat}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-paper/50 shrink-0">
                    {o.position}
                  </span>
                </summary>
                <p className="mt-3 text-sm text-paper/75 leading-relaxed">{o.statement}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
