import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="max-w-3xl mx-auto px-6 pt-16 pb-24">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-4">About</p>
          <h1 className="font-serif text-3xl sm:text-4xl mb-10">
            Why forty locked minds beat one balanced answer
          </h1>

          <div className="space-y-6 text-paper/80 leading-relaxed">
            <p>
              Ask a single AI model for a balanced take on a hard personal decision and you get one
              voice quietly averaging every perspective into a paragraph of studied neutrality. It
              sounds reasonable. It resolves nothing. Averaging isn&rsquo;t deliberation — it&rsquo;s
              the appearance of deliberation with none of the friction that makes deliberation
              useful.
            </p>
            <p>
              Parliament of One takes a different approach: independence is architectural, not
              stylistic. Forty seats are cast with locked charters — a fixed set of values, an
              epistemology, and a stake in the outcome — before the debate ever starts. A seat
              cannot be talked out of its worldview mid-session any more than a real actuary can be
              talked out of caring about tail risk. That rigidity is the point. It&rsquo;s what
              keeps the disagreement real instead of cosmetic.
            </p>
            <p>
              The system also runs an explicit anti-sycophancy quota: a meaningful share of seats
              are required to hold positions in tension with whatever the decider privately wants to
              hear. A parliament that only ever agrees with you isn&rsquo;t a parliament, it&rsquo;s
              a mirror with extra steps.
            </p>
            <p>
              Most importantly, arguments are not just stated, they are tested. In cross-examination,
              every rebuttal is scored as either surviving scrutiny or falling to a direct
              counter-argument. Arguments that fall are discarded — not softened, not folded back in
              quietly — so the amendments and the final vote are built only on what actually held up.
              The result is a transcript you can audit: who argued what, who conceded what, and which
              claims died on cross-examination rather than merely being talked over.
            </p>
            <p>
              Parliament of One is fully open source. The full session schema, the seven-phase
              pipeline, and the rendering layer are all documented in the project&rsquo;s{' '}
              <a
                href="https://github.com/TraceCohenTech/parliament-of-one"
                target="_blank"
                rel="noopener noreferrer"
                className="text-wire underline underline-offset-4"
              >
                GitHub README
              </a>
              , so you can run your own decision through your own parliament.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
