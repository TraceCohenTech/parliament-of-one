# Parliament of One

**A personal decision, deliberated by a parliament of 40 artificial minds.**

Ask a single AI for a "balanced" take on a hard personal decision and you get one voice quietly
averaging every perspective into a paragraph of studied neutrality. Averaging isn't deliberation —
it's the appearance of deliberation with none of the friction that makes deliberation useful.

Parliament of One takes a different approach. A personal decision (e.g. *"Should I move to
Florida?"*) is turned into a formal motion, and a 40-seat parliament of AI agents — each cast with
a **locked worldview**, epistemology, and stake in the outcome — debates it. Seats form factions,
cross-examine each other's arguments, concede what doesn't hold up, propose amendments to the
motion, and finally hold a full roll-call vote. Every argument that falls in cross-examination is
discarded, not softened. The result is an auditable transcript: who argued what, what survived, and
who changed their mind and why.

This repository is the public product site — a static Next.js app with a gallery of published
sessions, per-session record pages at `/s/<slug>`, and an [Ask the Parliament](#ask-the-parliament)
request flow.

## Why 40 locked minds beat one balanced answer

- **Independence is architectural, not stylistic.** Each seat's charter (values, epistemology,
  stake) is fixed before the debate starts and cannot be talked out of mid-session.
- **An anti-sycophancy quota** requires a meaningful share of seats to hold positions in tension
  with what the decider privately wants to hear.
- **Arguments are tested, not just stated.** In cross-examination, every rebuttal is scored as
  either *survives* or *falls* against a direct counter-argument. Fallen arguments are discarded
  from the final motion and the vote.

## The seven phases

```
 ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
 │  Intake  │──▶│ Casting  │──▶│ Openings │──▶│ Factions │
 └──────────┘   └──────────┘   └──────────┘   └──────────┘
                                                     │
      ┌──────────────────────────────────────────────┘
      ▼
 ┌────────────────────┐   ┌────────────┐   ┌──────────┐
 │ Cross-Examination   │──▶│ Amendments │──▶│   Vote   │
 └────────────────────┘   └────────────┘   └──────────┘
```

```mermaid
flowchart LR
  A[Intake] --> B[Casting]
  B --> C[Openings]
  C --> D[Factions]
  D --> E[Cross-Examination]
  E --> F[Amendments]
  F --> G[Vote]
```

1. **Intake** — the personal decision is decomposed into a formal motion, rival motions, and the
   assumptions it depends on.
2. **Casting** — 40 seats are cast with locked worldviews, epistemologies, and stakes.
3. **Openings** — every seat delivers an opening statement and stakes a position (support the
   primary motion, support a rival, oppose, or conditional).
4. **Factions** — seats with aligned arguments coalesce into factions, each with a designated
   speaker and a core argument.
5. **Cross-Examination** — factions rebut each other directly; arguments must survive scrutiny or
   are formally discarded.
6. **Amendments** — factions propose amendments to the motion that resolve objections without
   abandoning the core decision.
7. **Vote** — a full roll call is taken on the amended motion, recorded with a reason per seat.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To produce a fully static build (output goes to `out/`, no server required):

```bash
npm run build
```

The site is configured with `output: 'export'` in `next.config.js` — it is 100% static, with no
API routes, server actions, or middleware. It can be hosted from any static file host.

## Multi-session structure

Sessions live in `data/sessions/<slug>.json` — one file per session. At build time,
`lib/sessions.ts` reads the whole directory with `fs.readdirSync` (build-time only; the site is a
static export with no server), sorts newest-first, and:

- the **homepage** renders a gallery card per session (question, date, mini hemicycle, tally,
  CARRIED / DEFEATED / HUNG verdict badge);
- **`app/s/[slug]/page.tsx`** uses `generateStaticParams` to emit one full record page per
  session file. Drop a new valid JSON file into `data/sessions/` and rebuild — that's the whole
  publish step.

**Privacy invariant:** the JSON keeps a private `decider` field for provenance, but the site only
ever renders `decider_public` (falling back to `"Anonymous decider"`). Never wire `decider` into a
component.

## Ask the Parliament

The `/ask` page is a static form with no backend: submitting builds a prefilled GitHub issue URL
(`issues/new?title=...&body=...`) containing the question, optional context, and chamber size
(24 or 40 seats). Requests use the
[session-request issue template](.github/ISSUE_TEMPLATE/session-request.md). Accepted requests are
run by the AI orchestrator (below) and published to the gallery with an anonymized decider label.

## Run your own parliament

The deliberation itself is a multi-agent AI workflow that executes the seven phases below
(intake → casting → openings → factions → cross-examination → amendments → vote), writing each
phase's output to a journal. To publish a finished run to this site:

```bash
node scripts/extract-session.js <workflow-output.json> <journal.jsonl> \
  "Should I take the job?" 2026-07-06 take-the-job "An anonymous engineer"
# -> writes data/sessions/take-the-job.json
npm run build
```

`scripts/extract-session.js` converts a workflow output file (plus the journal, for seat charters)
into the site's session schema, marks seats absent from the roll call as ABSTAIN, and recomputes
the tally. `scripts/gen-session.js` is a reference generator that demonstrates producing a fully
internally-consistent session file (and the invariant checks) from scratch.

## The session data contract

Each `data/sessions/<slug>.json` file matches the following TypeScript shape (see
`lib/types.ts`):

```ts
export type Vote = 'AYE' | 'NAY' | 'ABSTAIN';
export type OpeningPosition = 'support-primary' | 'support-rival' | 'oppose' | 'conditional';

export type Seat = {
  name: string;
  values?: string;
  epistemology?: string;
  stake?: string;
  disposition_hint?: string;
};

export type Opening = {
  seat: string;
  position: OpeningPosition;
  statement: string;
};

export type Faction = {
  name: string;
  members: string[];
  core_argument: string;
  speaker: string;
};

export type Rebuttal = {
  faction: string;
  concession: string;
  rebuttals: {
    target_faction: string;
    rebuttal: string;
    their_argument: 'survives' | 'falls';
  }[];
};

export type Amendment = {
  faction: string;
  amendment: string;
};

export type RollCallEntry = {
  seat: string;
  vote: Vote;
  reason: string;
  changed_mind: boolean;
  failure_prediction?: string;
};

export type Session = {
  slug?: string;            // URL slug; falls back to the filename
  subtitle?: string;        // optional short display subtitle
  question: string;
  decider: string;          // PRIVATE provenance field — never rendered
  decider_public?: string;  // display-safe decider label; UI falls back to "Anonymous decider"
  date: string;
  motion: { primary: string; rivals: string[]; assumptions: string[] };
  seats: Seat[];
  openings: Opening[];
  factions: Faction[];
  disputed_facts: string[];
  fact_check: string | null;
  rebuttals: Rebuttal[];
  amendments: Amendment[];
  final: { final_motion: string; deal_summary: string; strange_coalition: string };
  votes: RollCallEntry[];
  tally: { AYE: number; NAY: number; ABSTAIN: number };
};
```

**Invariants the renderer assumes:** `seats.length === openings.length === votes.length`, every
`votes[i].seat` and `openings[i].seat` matches a `seats[i].name` exactly once, and
`tally.AYE + tally.NAY + tally.ABSTAIN` equals the total number of votes. The bundled
`scripts/gen-session.js` script demonstrates generating a session file and validating these
invariants programmatically before writing it. Chamber sizes of 24 or 40 seats are both supported
by the renderer.

## Stack

Next.js 14 (App Router) + TypeScript + Tailwind CSS, statically exported. No external network
requests, no remote fonts, no analytics.

## License

MIT. See [LICENSE](./LICENSE).
