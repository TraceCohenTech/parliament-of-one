import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import MiniHemicycle from '@/components/MiniHemicycle';
import { getAllSessions, displayDecider, verdict } from '@/lib/sessions';

const PHASES = [
  { n: '01', name: 'Intake', desc: 'The personal decision is decomposed into a formal motion, rival motions, and the assumptions it depends on.' },
  { n: '02', name: 'Casting', desc: 'Forty seats are cast with locked worldviews, epistemologies, and stakes — no seat can be talked out of its charter.' },
  { n: '03', name: 'Openings', desc: 'Every seat delivers an opening statement and stakes a position: support, oppose, or conditional.' },
  { n: '04', name: 'Factions', desc: 'Seats with aligned arguments coalesce into factions, each with a designated speaker and core argument.' },
  { n: '05', name: 'Cross-Examination', desc: 'Factions rebut each other directly. Arguments must survive scrutiny or are formally discarded.' },
  { n: '06', name: 'Amendments', desc: 'Factions propose amendments to the motion that resolve objections without abandoning the core decision.' },
  { n: '07', name: 'Vote', desc: 'A full roll call is taken on the amended motion. Every vote is recorded with a reason.' },
];

const VERDICT_STYLE: Record<string, string> = {
  CARRIED: 'text-aye border-aye',
  DEFEATED: 'text-nay border-nay',
  HUNG: 'text-abstain border-abstain',
};

export default function HomePage() {
  const sessions = getAllSessions();

  return (
    <>
      <NavBar />
      <main className="flex-1">
        {/* Hero — the concept pitch */}
        <section className="max-w-5xl mx-auto px-6 pt-16 sm:pt-24 pb-12 text-center">
          <div className="flex justify-center mb-8 animate-gavel">
            <div className="seal">
              <span className="seal-text">
                Motion
                <br />
                Filed
              </span>
            </div>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50 mb-4">
            The Chamber Is In Session
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-tight max-w-3xl mx-auto animate-fadein">
            Your hardest decision, debated by a parliament of AI minds.
          </h1>
          <p className="mt-6 text-paper/70 max-w-2xl mx-auto leading-relaxed">
            A personal decision becomes a formal motion. Forty AI seats with locked worldviews
            debate it — factions form, arguments fall on cross-examination, amendments pass — and a
            full roll-call vote is recorded, every vote with a reason.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/ask"
              className="font-mono text-xs uppercase tracking-widest border border-wire text-wire px-5 py-3 rounded-sm hover:bg-wire hover:text-ink transition-colors"
            >
              Ask the Parliament
            </Link>
            <a
              href="#sessions"
              className="font-mono text-xs uppercase tracking-widest border border-paper/25 text-paper/70 px-5 py-3 rounded-sm hover:text-paper hover:border-paper/50 transition-colors"
            >
              Browse Sessions
            </a>
          </div>
        </section>

        {/* Session gallery */}
        <section id="sessions" className="max-w-5xl mx-auto px-6 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-8 text-center">
            The Docket — {sessions.length} Session{sessions.length === 1 ? '' : 's'} On Record
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sessions.map((s) => {
              const v = verdict(s.tally);
              return (
                <Link
                  key={s.slug}
                  href={`/s/${s.slug}`}
                  className="group border border-paper/15 rounded-sm p-6 hover:border-paper/40 transition-colors block"
                >
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-paper/50">
                      {s.date} &middot; {s.seats.length} seats
                    </p>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded border shrink-0 ${VERDICT_STYLE[v]}`}
                    >
                      {v}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl leading-snug mb-1 group-hover:text-wire transition-colors">
                    &ldquo;{s.question}&rdquo;
                  </h2>
                  <p className="text-xs text-paper/55 mb-4">On behalf of {displayDecider(s)}</p>
                  <MiniHemicycle session={s} />
                  <div className="mt-4 flex justify-between font-mono text-xs">
                    <span className="text-aye">{s.tally.AYE} AYE</span>
                    <span className="text-nay">{s.tally.NAY} NAY</span>
                    <span className="text-abstain">{s.tally.ABSTAIN} ABSTAIN</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* How it works */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-8 text-center">
            How It Works
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PHASES.map((phase) => (
              <div key={phase.n} className="border border-paper/15 rounded-sm p-5">
                <p className="font-mono text-xs text-wire mb-2">{phase.n}</p>
                <p className="font-serif text-lg mb-2">{phase.name}</p>
                <p className="text-sm text-paper/65 leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
