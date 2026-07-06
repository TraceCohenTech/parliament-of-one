import Link from 'next/link';
import { notFound } from 'next/navigation';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import Hemicycle from '@/components/Hemicycle';
import VoteTallyBar from '@/components/VoteTallyBar';
import { getAllSessions, getSessionBySlug, displayDecider, verdict } from '@/lib/sessions';

export function generateStaticParams() {
  return getAllSessions().map((s) => ({ slug: s.slug as string }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const session = getSessionBySlug(params.slug);
  if (!session) return {};
  return {
    title: `${session.question} — Parliament of One`,
    description: `Deliberated by a parliament of ${session.seats.length} AI minds. Verdict: ${verdict(session.tally)} — ${session.tally.AYE} AYE, ${session.tally.NAY} NAY, ${session.tally.ABSTAIN} ABSTAIN.`,
  };
}

const SECTIONS = [
  { id: 'chamber', label: 'Chamber' },
  { id: 'motion', label: 'Motion' },
  { id: 'factions', label: 'Factions' },
  { id: 'cross-examination', label: 'Cross-Exam' },
  { id: 'amendments', label: 'Amendments' },
  { id: 'roll-call', label: 'Roll Call' },
  { id: 'openings', label: 'Openings' },
];

export default function SessionPage({ params }: { params: { slug: string } }) {
  const data = getSessionBySlug(params.slug);
  if (!data) notFound();

  const nayVotes = data.votes.filter((v) => v.vote === 'NAY' && v.failure_prediction);
  const decider = displayDecider(data);
  const v = verdict(data.tally);

  return (
    <>
      <NavBar />

      {/* Sticky in-page section nav */}
      <div className="sticky top-0 z-20 border-b border-paper/15 bg-ink/95 backdrop-blur">
        <nav
          aria-label="Session sections"
          className="max-w-5xl mx-auto px-6 py-3 flex items-center gap-5 overflow-x-auto font-mono text-[11px] uppercase tracking-widest text-paper/60"
        >
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="hover:text-wire transition-colors whitespace-nowrap">
              {s.label}
            </a>
          ))}
        </nav>
      </div>

      <main className="flex-1">
        {/* Hero */}
        <section id="chamber" className="max-w-5xl mx-auto px-6 pt-16 sm:pt-20 pb-12 text-center scroll-mt-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50 mb-4">
            Session {data.date} &middot; Motion{' '}
            <span
              className={
                v === 'CARRIED' ? 'text-aye' : v === 'DEFEATED' ? 'text-nay' : 'text-abstain'
              }
            >
              {v}
            </span>
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-tight max-w-3xl mx-auto animate-fadein">
            &ldquo;{data.question}&rdquo;
          </h1>
          <p className="mt-6 text-paper/70 max-w-xl mx-auto">
            Deliberated by a parliament of {data.seats.length} artificial minds, on behalf of{' '}
            {decider}.
          </p>
        </section>

        <section className="max-w-5xl mx-auto px-6 py-12">
          <p className="text-center font-mono text-xs uppercase tracking-widest text-paper/50 mb-6">
            The Hemicycle
          </p>
          <Hemicycle session={data} />
        </section>

        <section className="max-w-3xl mx-auto px-6 py-12">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-4 text-center">
            Final Roll Call
          </p>
          <VoteTallyBar tally={data.tally} />
        </section>

        <section className="max-w-3xl mx-auto px-6 py-12">
          <div className="border border-paper/25 rounded-sm p-8 sm:p-10 bg-paper/[0.03]">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50 text-center mb-6">
              The Amended Motion, As Passed
            </p>
            <p className="font-serif text-xl sm:text-2xl leading-relaxed text-center">
              {data.final.final_motion}
            </p>
            <hr className="my-6 border-paper/15" />
            <p className="text-sm text-paper/75 leading-relaxed">{data.final.deal_summary}</p>
          </div>
        </section>

        {/* Motion + rivals + assumptions */}
        <section id="motion" className="max-w-4xl mx-auto px-6 py-12 border-t border-paper/10 scroll-mt-16">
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
        <section id="factions" className="max-w-5xl mx-auto px-6 py-12 border-t border-paper/10 scroll-mt-16">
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
        <section
          id="cross-examination"
          className="max-w-5xl mx-auto px-6 py-12 border-t border-paper/10 scroll-mt-16"
        >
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
        <section id="amendments" className="max-w-4xl mx-auto px-6 py-12 border-t border-paper/10 scroll-mt-16">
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
        <section id="roll-call" className="max-w-5xl mx-auto px-6 py-12 border-t border-paper/10 scroll-mt-16">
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
                {data.votes.map((vote) => (
                  <tr key={vote.seat} className="border-b border-paper/10 align-top">
                    <td className="py-3 pr-4 whitespace-nowrap font-serif">
                      {vote.seat}
                      {vote.changed_mind && (
                        <span className="ml-2 text-[10px] font-mono uppercase text-wire align-middle">
                          switched
                        </span>
                      )}
                    </td>
                    <td className="py-3 pr-4 whitespace-nowrap">
                      <span
                        className={
                          'font-mono text-xs px-2 py-1 rounded ' +
                          (vote.vote === 'AYE'
                            ? 'text-aye border border-aye'
                            : vote.vote === 'NAY'
                            ? 'text-nay border border-nay'
                            : 'text-abstain border border-abstain')
                        }
                      >
                        {vote.vote}
                      </span>
                    </td>
                    <td className="py-3 text-paper/75">{vote.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Early warning checklist */}
        {nayVotes.length > 0 && (
          <section className="max-w-4xl mx-auto px-6 py-12 border-t border-paper/10">
            <div className="border-2 border-nay/60 rounded-sm p-6 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-nay mb-4">
                Early-Warning Checklist
              </p>
              <ul className="space-y-3">
                {nayVotes.map((vote) => (
                  <li key={vote.seat} className="text-sm text-paper/80 leading-relaxed">
                    <span className="font-mono text-xs text-nay">{vote.seat}: </span>
                    {vote.failure_prediction}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Opening statements accordion */}
        <section id="openings" className="max-w-4xl mx-auto px-6 py-12 border-t border-paper/10 scroll-mt-16">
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

        {/* Back to gallery / ask CTA */}
        <section className="max-w-4xl mx-auto px-6 py-12 border-t border-paper/10 text-center">
          <p className="text-paper/70 mb-6">Have a hard decision of your own?</p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/ask"
              className="font-mono text-xs uppercase tracking-widest border border-wire text-wire px-5 py-3 rounded-sm hover:bg-wire hover:text-ink transition-colors"
            >
              Ask the Parliament
            </Link>
            <Link
              href="/#sessions"
              className="font-mono text-xs uppercase tracking-widest border border-paper/25 text-paper/70 px-5 py-3 rounded-sm hover:text-paper hover:border-paper/50 transition-colors"
            >
              All Sessions
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
