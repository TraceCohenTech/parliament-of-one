import type { Metadata } from 'next';
import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import MiniHemicycle from '@/components/MiniHemicycle';
import AskForm from './AskForm';
import { getAllSessions } from '@/lib/sessions';

export const metadata: Metadata = {
  title: 'Ask the Parliament — Parliament of One',
  description:
    'Submit your hardest decision and have it debated by a parliament of AI minds with locked worldviews.',
};

const DELIVERABLES = [
  { name: 'The Hemicycle', desc: 'Every seat placed and colored by its final vote — see the shape of the disagreement at a glance.' },
  { name: 'A Formal Motion', desc: 'Your question decomposed into a primary motion, rival motions, and the assumptions it stands on.' },
  { name: 'Cross-Examination Record', desc: 'Every rebuttal scored as survives or falls — fallen arguments go to the graveyard, not back into the vote.' },
  { name: 'Full Roll Call', desc: 'Every seat votes AYE, NAY, or ABSTAIN with a written reason. Mind-changers are flagged.' },
  { name: 'Early-Warning Checklist', desc: 'Each NAY voter records what failure will look like — a pre-mortem you can check against reality.' },
  { name: 'The Amended Motion', desc: 'Not a yes/no — a negotiated, amended version of your decision that survived the chamber.' },
];

export default function AskPage() {
  const example = getAllSessions()[0];

  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="max-w-3xl mx-auto px-6 pt-16 sm:pt-24 pb-10 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50 mb-4">
            File a Motion
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl leading-tight animate-fadein">
            Ask the Parliament
          </h1>
          <p className="mt-6 text-paper/70 leading-relaxed max-w-xl mx-auto">
            Bring the decision you keep circling. It will be formalized into a motion, cast to a
            chamber of AI seats with locked worldviews, debated through cross-examination and
            amendments, and put to a recorded vote — then published to the public gallery.
          </p>
        </section>

        <section className="max-w-2xl mx-auto px-6 py-8">
          <AskForm />
        </section>

        {/* What you get */}
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-paper/10">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-8 text-center">
            What Comes Back
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-1 border border-paper/15 rounded-sm p-5">
              {example ? (
                <>
                  <MiniHemicycle session={example} />
                  <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-widest text-paper/50">
                    A published session&rsquo;s hemicycle
                  </p>
                </>
              ) : (
                <p className="text-sm text-paper/60">The chamber awaits its first motion.</p>
              )}
            </div>
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {DELIVERABLES.map((d) => (
                <div key={d.name} className="border border-paper/15 rounded-sm p-5">
                  <p className="font-serif text-lg mb-2">{d.name}</p>
                  <p className="text-sm text-paper/65 leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expectations + self-host */}
        <section className="max-w-3xl mx-auto px-6 py-16 border-t border-paper/10">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-6">
            How Requests Are Handled
          </p>
          <div className="space-y-5 text-paper/75 text-sm leading-relaxed">
            <p>
              This site is fully static — there is no backend taking your submission. Filing the
              form opens a prefilled GitHub issue on the open-source repository. From there,
              sessions are run by an AI orchestrator: a multi-agent workflow that executes all
              seven parliamentary phases (intake, casting, openings, factions, cross-examination,
              amendments, vote) and publishes the finished record to the gallery.
            </p>
            <p>
              Deliberations take roughly <span className="text-paper">30&ndash;60 minutes of
              parliamentary time</span> once a session is convened; expect the published record
              within a few days of your request being accepted. Not every request is run — clear,
              genuinely hard, two-sided decisions get priority.
            </p>
            <p>
              Prefer to keep your decision private? Run your own parliament: the entire pipeline is
              open source. See the{' '}
              <a
                href="https://github.com/TraceCohenTech/parliament-of-one#run-your-own-parliament"
                target="_blank"
                rel="noopener noreferrer"
                className="text-wire underline underline-offset-4"
              >
                &ldquo;Run your own parliament&rdquo; section of the README
              </a>{' '}
              for the workflow phases, the session schema, and the extraction script that turns a
              workflow run into a publishable session file.
            </p>
            <p>
              Curious what a finished session looks like first?{' '}
              <Link href="/#sessions" className="text-wire underline underline-offset-4">
                Browse the gallery
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
