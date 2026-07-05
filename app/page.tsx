import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import Hemicycle from '@/components/Hemicycle';
import VoteTallyBar from '@/components/VoteTallyBar';
import session from '@/data/session.json';
import type { Session } from '@/lib/types';

const data = session as Session;

const PHASES = [
  { n: '01', name: 'Intake', desc: 'The personal decision is decomposed into a formal motion, rival motions, and the assumptions it depends on.' },
  { n: '02', name: 'Casting', desc: 'Forty seats are cast with locked worldviews, epistemologies, and stakes — no seat can be talked out of its charter.' },
  { n: '03', name: 'Openings', desc: 'Every seat delivers an opening statement and stakes a position: support, oppose, or conditional.' },
  { n: '04', name: 'Factions', desc: 'Seats with aligned arguments coalesce into factions, each with a designated speaker and core argument.' },
  { n: '05', name: 'Cross-Examination', desc: 'Factions rebut each other directly. Arguments must survive scrutiny or are formally discarded.' },
  { n: '06', name: 'Amendments', desc: 'Factions propose amendments to the motion that resolve objections without abandoning the core decision.' },
  { n: '07', name: 'Vote', desc: 'A full roll call is taken on the amended motion. Every vote is recorded with a reason.' },
];

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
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
            Motion {data.date} &middot; Roll Call No. 1
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-tight max-w-3xl mx-auto animate-fadein">
            &ldquo;{data.question}&rdquo;
          </h1>
          <p className="mt-6 text-paper/70 max-w-xl mx-auto">
            Deliberated by a parliament of 40 artificial minds, on behalf of {data.decider}.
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

        <section className="max-w-3xl mx-auto px-6 py-16">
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
