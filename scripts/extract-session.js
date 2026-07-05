#!/usr/bin/env node
// Convert a Parliament of One workflow output file (+ journal for seat charters)
// into the site's data/session.json format.
// Usage: node scripts/extract-session.js <workflow-output.json> <journal.jsonl> <question> <date> [out.json]
const fs = require('fs');

const [outputFile, journalFile, question, date, outPath] = process.argv.slice(2);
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

const voteBySeat = Object.fromEntries(r.votes.map(v => [v.seat, v]));
const seats = r.seats.map(name => {
  const c = charters[name] || {};
  return { name, values: c.values, epistemology: c.epistemology, stake: c.stake, disposition_hint: c.disposition_hint };
});
// Seats with no recorded vote are marked ABSTAIN (absent from roll call).
const votes = r.seats.map(name => voteBySeat[name] || {
  seat: name, vote: 'ABSTAIN', reason: 'Absent for the roll call.', changed_mind: false
});
const tally = {
  AYE: votes.filter(v => v.vote === 'AYE').length,
  NAY: votes.filter(v => v.vote === 'NAY').length,
  ABSTAIN: votes.filter(v => v.vote === 'ABSTAIN').length,
};

const session = {
  question, decider: 'Trace Cohen', date,
  motion: r.motion, seats, openings: r.openings, factions: r.factions,
  disputed_facts: r.disputed_facts, fact_check: r.fact_check ? String(r.fact_check) : null,
  rebuttals: r.rebuttals, amendments: r.amendments.map(a => ({ faction: a.faction, amendment: String(a.amendment) })),
  final: r.final, votes, tally,
};
const dest = outPath || 'data/session.json';
fs.writeFileSync(dest, JSON.stringify(session, null, 2));
console.log(`Wrote ${dest}: ${seats.length} seats, ${votes.length} votes, tally AYE ${tally.AYE} / NAY ${tally.NAY} / ABSTAIN ${tally.ABSTAIN}, charters matched: ${Object.keys(charters).length}`);
