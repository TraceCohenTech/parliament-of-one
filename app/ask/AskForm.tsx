'use client';

import { useState } from 'react';

const REPO = 'https://github.com/TraceCohenTech/parliament-of-one';

export default function AskForm() {
  const [question, setQuestion] = useState('');
  const [context, setContext] = useState('');
  const [chamber, setChamber] = useState<24 | 40>(40);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = question.trim();
    if (!q) return;
    const title = `Session request: ${q}`;
    const body = [
      '## Question',
      q,
      '',
      '## Context',
      context.trim() || '_None provided._',
      '',
      '## Chamber size',
      `${chamber} seats`,
      '',
      '---',
      '_Filed via the Ask the Parliament form. Sessions are run by an AI orchestrator and published to the public gallery — do not include anything you would not want on the record._',
    ].join('\n');
    const url = `${REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label
          htmlFor="question"
          className="block font-mono text-xs uppercase tracking-widest text-paper/60 mb-2"
        >
          The Question <span className="text-nay">*</span>
        </label>
        <textarea
          id="question"
          required
          rows={3}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Should I quit my job to start a company?"
          className="w-full bg-paper/[0.03] border border-paper/25 rounded-sm px-4 py-3 font-serif text-lg text-paper placeholder:text-paper/30 focus:outline-none focus:border-wire transition-colors resize-y"
        />
        <p className="mt-2 text-xs text-paper/50">
          Phrase it as a decision you have to make — the intake phase will formalize it into a
          motion with rivals.
        </p>
      </div>

      <div>
        <label
          htmlFor="context"
          className="block font-mono text-xs uppercase tracking-widest text-paper/60 mb-2"
        >
          Context <span className="text-paper/40 normal-case tracking-normal">(optional)</span>
        </label>
        <textarea
          id="context"
          rows={5}
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder="Constraints, deadlines, what you've already tried, what keeps you up at night about it…"
          className="w-full bg-paper/[0.03] border border-paper/25 rounded-sm px-4 py-3 text-sm text-paper placeholder:text-paper/30 focus:outline-none focus:border-wire transition-colors resize-y"
        />
        <p className="mt-2 text-xs text-paper/50">
          Sessions are published publicly. Share what a stranger may read; the record shows an
          anonymous decider label, never your name.
        </p>
      </div>

      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-paper/60 mb-2">
          Chamber Size
        </p>
        <div className="flex gap-4">
          {([24, 40] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setChamber(n)}
              aria-pressed={chamber === n}
              className={
                'flex-1 border rounded-sm px-4 py-4 text-left transition-colors ' +
                (chamber === n
                  ? 'border-wire text-paper bg-wire/10'
                  : 'border-paper/20 text-paper/60 hover:border-paper/40')
              }
            >
              <span className="font-serif text-2xl block">{n} seats</span>
              <span className="text-xs text-paper/55">
                {n === 24 ? 'Faster session, tighter factions' : 'Full chamber, maximum friction'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full font-mono text-sm uppercase tracking-widest border border-wire text-wire px-6 py-4 rounded-sm hover:bg-wire hover:text-ink transition-colors"
      >
        File the Motion — Opens a GitHub Issue
      </button>
      <p className="text-center text-xs text-paper/50">
        No account with us needed — requests are filed as GitHub issues on the open-source repo.
      </p>
    </form>
  );
}
