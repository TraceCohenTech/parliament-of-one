#!/usr/bin/env node
// Convert a Parliament of One workflow output file (+ journal for seat charters)
// into a data/sessions/<slug>.json file the site can render.
// Usage: node scripts/extract-session.js <workflow-output.json> <journal.jsonl> <question> <date> <slug> [decider_public] [out.json]
const fs = require('fs');
const path = require('path');

const [outputFile, journalFile, question, date, slug, deciderPublicArg, outPathArg] = process.argv.slice(2);
if (!slug) {
  console.error('Usage: node scripts/extract-session.js <workflow-output.json> <journal.jsonl> <question> <date> <slug> [decider_public] [out.json]');
  process.exit(1);
}
const deciderPublic = deciderPublicArg || 'Anonymous decider';
const outPath = outPathArg || path.join('data', 'sessions', `${slug}.json`);
const o = JSON.parse(fs.readFileSync(outputFile, 'utf8'));
const r = o.result;
if (!r || !r.votes) { console.error('No result in output file'); process.exit(1); }

// Seat charters live in the casting agent's result inside the journal.
let charters = {};
try {
  const lines = fs.readFileSync(journalFile, 'utf8').split('\n').filter(Boolean);
  for (const line of lines) {
    let j; try { j = JSON.parse(line); } catch { continue; }
    const v = j.result ?? j.value ?? j.data;
    if (v && v.seats && Array.isArray(v.seats) && v.seats[0] && v.seats[0].values) {
      for (const s of v.seats) charters[s.name] = s;
    }
  }
} catch (e) { console.error('journal parse warning:', e.message); }

// r.seats may be an array of names (original run) or full charter objects (generic runs).
const seatNames = r.seats.map(s => (typeof s === 'string' ? s : s.name));
r.seats.forEach(s => { if (typeof s === 'object' && s.name && !charters[s.name]) charters[s.name] = s; });
const voteBySeat = Object.fromEntries(r.votes.map(v => [v.seat, v]));
const seats = seatNames.map(name => {
  const c = charters[name] || {};
  return { name, values: c.values, epistemology: c.epistemology, stake: c.stake, disposition_hint: c.disposition_hint };
});
// Seats with no recorded vote are marked ABSTAIN (absent from roll call).
const votes = seatNames.map(name => voteBySeat[name] || {
  seat: name, vote: 'ABSTAIN', reason: 'Absent for the roll call.', changed_mind: false
});
const tally = {
  AYE: votes.filter(v => v.vote === 'AYE').length,
  NAY: votes.filter(v => v.vote === 'NAY').length,
  ABSTAIN: votes.filter(v => v.vote === 'ABSTAIN').length,
};

const session = {
  slug, question, decider: 'Trace Cohen', decider_public: deciderPublic, date,
  motion: r.motion, seats, openings: r.openings, factions: r.factions,
  disputed_facts: r.disputed_facts, fact_check: r.fact_check ? String(r.fact_check) : null,
  rebuttals: r.rebuttals, amendments: r.amendments.map(a => ({ faction: a.faction, amendment: String(a.amendment) })),
  final: r.final, votes, tally,
};
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(session, null, 2));
console.log(`Wrote ${outPath}: ${seats.length} seats, ${votes.length} votes, tally AYE ${tally.AYE} / NAY ${tally.NAY} / ABSTAIN ${tally.ABSTAIN}, charters matched: ${Object.keys(charters).length}`);
