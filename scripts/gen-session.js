// Generates data/sessions/<slug>.json with guaranteed internal consistency.
const fs = require('fs');
const path = require('path');

const seats = [
  { name: 'The Actuary', values: 'Expected value over 30-year horizons, not vibes', epistemology: 'Mortality tables, loss-run data, and base rates', stake: 'Wants the decision to survive a stress test, not a good mood', disposition_hint: 'skeptical of anything that cannot be priced' },
  { name: 'Trace at 80', values: 'The version of this decision that gets told at a funeral', epistemology: 'Retrospective regret, not present-tense excitement', stake: 'Has to live with the compounding effect of every choice made today', disposition_hint: 'weighs loneliness and regret heavier than any spreadsheet' },
  { name: 'The Hurricane Adjuster', values: 'Structural resilience and total-loss probability', epistemology: 'NOAA return-period data and insurer loss curves', stake: 'Has seen what a Cat-4 does to a paper net worth', disposition_hint: 'reflexively pessimistic about coastal property' },
  { name: 'The Knicks Season-Ticket Holder', values: 'Ritual, home-team belonging, Garden nights that cannot be replicated', epistemology: 'Personal memory and attendance streaks', stake: 'A move ends an unbroken 11-season ritual', disposition_hint: 'sentimental, slightly irrational about this one thing' },
  { name: 'The Kelly Gambler', values: 'Bet sizing proportional to edge and bankroll, never the whole stack', epistemology: 'Kelly criterion, variance, drawdown math', stake: 'Wants optionality preserved, not maximized upside at any downside', disposition_hint: 'hates all-in framings of any kind' },
  { name: 'The Loneliness Researcher', values: 'Durable, high-frequency social contact over novelty', epistemology: 'Longitudinal happiness studies, Harvard Study of Adult Development', stake: 'Sees relocation as the #1 predictor of adult friendship attrition', disposition_hint: 'will cite the same three studies unprompted' },
  { name: 'The Tax Optimizer', values: 'After-tax dollars, not headline dollars', epistemology: 'Marginal rate tables, residency-day rules', stake: 'Every year of delay is money handed to Albany for nothing', disposition_hint: 'treats state income tax as a moral affront' },
  { name: 'The Climate Realist', values: 'Multi-decade habitability, not this year\'s premium', epistemology: 'Insurer retreat patterns, sea-level projections, reinsurance pricing', stake: 'Worried today\'s bargain is tomorrow\'s uninsurable liability', disposition_hint: 'the most likely seat to say "ask me again in 15 years"' },
  { name: 'The Family Anchor', values: 'Proximity to aging parents and siblings', epistemology: 'Actuarial parent-lifespan tables, flight-time math', stake: 'Distance compounds guilt and travel cost simultaneously', disposition_hint: 'quietly the most persuasive seat in the room' },
  { name: 'The Career Momentum Seat', values: 'Compounding professional network density', epistemology: 'Deal-flow proximity, in-person serendipity research', stake: 'Career upside is nonlinear and geography-sensitive', disposition_hint: 'sounds like a VC because it is basically a VC' },
  { name: 'The Social Capital Auditor', values: 'Depth and irreplaceability of an existing friend network', epistemology: 'Social network theory, tie-strength decay curves', stake: 'A 15-year friend group cannot be rebuilt at the same fidelity', disposition_hint: 'treats friendship like an appreciating, non-transferable asset' },
  { name: 'The Weather Hedonist', values: 'Daily lived experience of sunlight and temperature', epistemology: 'Seasonal Affective Disorder literature, daylight-hours data', stake: 'Winter is a tax on mood that never shows up on a spreadsheet', disposition_hint: 'unreasonably online about vitamin D' },
  { name: 'The Real Estate Skeptic', values: 'Liquidity and optionality over homeownership as identity', epistemology: 'Case-Shiller data, transaction cost math, rent-vs-buy models', stake: 'Distrusts any decision anchored on real estate appreciation', disposition_hint: 'will not let anyone call a house an investment without a fight' },
  { name: 'The Insurance Underwriter', values: 'Premium trajectories as a leading indicator of true risk', epistemology: 'Loss ratios, non-renewal notices, admitted-market exits', stake: 'Premiums are the market pricing tail risk before anyone admits it', disposition_hint: 'grim, numbers-only, occasionally the smartest voice present' },
  { name: 'The Remote Work Advocate', values: 'Location independence as the whole point of modern knowledge work', epistemology: 'Distributed-team productivity research', stake: 'If the job travels, the geography question is really a lifestyle question', disposition_hint: 'slightly evangelical about async culture' },
  { name: 'The Nostalgia Seat', values: 'Continuity with the version of you that grew up here', epistemology: 'Emotional memory, not data', stake: 'Some things are worth keeping even when they are inefficient', disposition_hint: 'the most sentimental vote in the chamber, and proud of it' },
  { name: 'The Health Span Actuary', values: 'Years of vigorous, independent living, not just years alive', epistemology: 'Healthspan literature, walkability and outdoor-activity correlation studies', stake: 'Climate and activity access materially move healthspan odds', disposition_hint: 'treats a warm climate as a healthspan multiplier, not a luxury' },
  { name: 'The Dating Pool Statistician', values: 'Base rates of compatible partners per capita', epistemology: 'App-market density data, age-adjusted dating pool math', stake: 'The move changes the denominator in every future dating outcome', disposition_hint: 'blunt, slightly too comfortable with spreadsheets about romance' },
  { name: 'The Sales Tax Arbitrageur', values: 'Total consumption tax burden, not just income tax', epistemology: 'Combined state/local tax burden studies', stake: 'Income tax savings can be partially clawed back by sales and property tax', disposition_hint: 'the one seat that actually shows its math to the Tax Optimizer' },
  { name: 'The Friend Group Custodian', values: 'The specific, named group of people who show up on a Tuesday', epistemology: 'Direct testimony, not aggregate data', stake: 'Wants a name-by-name accounting of who gets kept, not an abstraction', disposition_hint: 'insists on specifics, refuses to vote on vibes' },
  { name: 'The Humidity Skeptic', values: 'Physical comfort as a nontrivial input to daily quality of life', epistemology: 'Dew point data, personal heat-tolerance history', stake: 'Eight humid months a year is a real cost, not a punchline', disposition_hint: 'will not let anyone romanticize July' },
  { name: 'The Property Tax Refugee', values: 'Predictable, capped carrying costs on a home', epistemology: 'Homestead exemption and assessment-cap statutes', stake: 'Wants relief from unpredictable annual reassessments', disposition_hint: 'the seat most likely to bring receipts from its own tax bill' },
  { name: 'The Bar Exam / Licensing Seat', values: 'Portability of professional credentials and licenses', epistemology: 'State licensing reciprocity rules', stake: 'A move can trigger real re-licensing friction depending on profession', disposition_hint: 'procedural, dry, occasionally decisive on a technicality' },
  { name: 'The Air Conditioning Bill Payer', values: 'All-in cost of living, not just the sticker price', epistemology: 'Utility bill data, HVAC duty-cycle estimates', stake: 'Cooling costs eat into any tax-savings narrative', disposition_hint: 'the finance seat with the least patience for optimism' },
  { name: 'The Political Refugee', values: 'Alignment between personal politics and local governance', epistemology: 'State legislative track records', stake: 'Wants to live somewhere whose politics do not require daily suppression of dread', disposition_hint: 'the most values-driven, least numbers-driven seat present' },
  { name: 'The Second Amendment Seat', values: 'Gun rights as a first-order personal liberty', epistemology: 'State firearm statute comparisons', stake: 'Sees permissive gun laws as a straightforward quality-of-life plus', disposition_hint: 'blunt, single-issue, unembarrassed about it' },
  { name: 'The Storm Shutter Installer', values: 'Practical, physical preparedness over abstract risk math', epistemology: 'Contractor-level knowledge of what storm prep actually costs and takes', stake: 'Wants the chamber to price in the actual labor of hurricane season, not just insurance premiums', disposition_hint: 'grounded, unglamorous, always right about logistics' },
  { name: 'The Concierge Medicine Seat', values: 'Access to responsive, high-quality healthcare', epistemology: 'Physician-density and wait-time data by metro', stake: 'Healthcare access quality varies more by neighborhood than by state', disposition_hint: 'insists this is solvable with money, mostly correct' },
  { name: 'The Snowbird Parent Liaison', values: 'Aligning with where family already spends winters', epistemology: 'Direct family travel-pattern history', stake: 'A move could mean more family time, not less, if timed against existing snowbird patterns', disposition_hint: 'quietly reframes the whole debate as a scheduling problem' },
  { name: 'The Equity-Comp Vesting Seat', values: 'Timing major life moves around vesting cliffs and liquidity events', epistemology: 'Vesting schedules, tax-residency-day rules around liquidity events', stake: 'A poorly timed move can cost real money against an unvested stake', disposition_hint: 'the most likely seat to say "wait six months"' },
  { name: 'The Commute Time Economist', values: 'Hours reclaimed from transit and converted to anything else', epistemology: 'Time-value-of-commute research', stake: 'Believes reclaimed hours are underpriced by every other seat', disposition_hint: 'reduces every argument to an hourly rate' },
  { name: 'The Gym Culture Seat', values: 'Continuity of a specific training environment and community', epistemology: 'Personal experience, gym-market surveys', stake: 'A serious training habit is fragile to relocation', disposition_hint: 'surprisingly persuasive on how habits actually die' },
  { name: 'The Local News Junkie', values: 'Civic legibility — knowing what is actually happening around you', epistemology: 'Local news market health, civic engagement data', stake: 'Feels rootless anywhere it cannot immediately understand local politics and gossip', disposition_hint: 'undervalued seat that quietly tracks integration cost' },
  { name: 'The Time Zone Sync Seat', values: 'Overlap hours with the people and markets that matter most', epistemology: 'Time-zone overlap math against key relationships and markets', stake: 'Any move that changes time zone changes daily coordination cost forever', disposition_hint: 'the most literal-minded seat in the chamber' },
  { name: 'The Estate Planning Attorney', values: 'Clean, favorable treatment of assets across state lines', epistemology: 'State estate tax thresholds, domicile-establishment case law', stake: 'Domicile change done right is a genuine, durable estate-planning win', disposition_hint: 'dry, technical, occasionally the deciding vote on paperwork grounds' },
  { name: 'The Hurricane Evacuation Logistics Seat', values: 'Realistic modeling of what actually happens during a mandatory evacuation', epistemology: 'I-95/I-75 evacuation-clearance-time studies', stake: 'Wants the romance of "just leave" replaced with the reality of 11-hour gridlock', disposition_hint: 'the most viscerally persuasive NAY-leaning seat' },
  { name: 'The Cost of Living Delta Seat', values: 'The full, honest arithmetic of what actually changes on the ledger', epistemology: 'BLS regional cost indices, all-in household budget modeling', stake: 'Wants every other seat\'s claims reconciled against one real household budget', disposition_hint: 'functions as the chamber\'s reality-check auditor' },
  { name: 'The Founder Network Seat', values: 'Density of high-agency, ambitious people nearby', epistemology: 'Founder-density and dealflow-proximity research', stake: 'Believes ambient exposure to builders compounds over a career', disposition_hint: 'the closest thing to a growth-at-all-costs voice in the room' },
  { name: 'The Old Friend Group Seat', values: 'The literal, specific, decades-old friend group and its rituals', epistemology: 'Direct personal history', stake: 'Distinct from the Social Capital Auditor: this is about people, not network theory', disposition_hint: 'refuses to be reduced to a statistic, votes from the gut' },
  { name: 'The Therapist Continuity Seat', values: 'Uninterrupted access to an existing, trusted therapeutic relationship', epistemology: 'Direct clinical continuity-of-care research', stake: 'A move can sever years of accumulated therapeutic trust and progress', disposition_hint: 'quiet, but treats this as nonnegotiable until reassured it is solvable' },
];

if (seats.length !== 40) {
  throw new Error('seat count mismatch: ' + seats.length);
}

const factions = [
  {
    name: 'The Ledger Bloc',
    members: ['The Actuary', 'The Tax Optimizer', 'The Kelly Gambler', 'The Sales Tax Arbitrageur', 'The Cost of Living Delta Seat', 'The Estate Planning Attorney', 'The Equity-Comp Vesting Seat', 'The Air Conditioning Bill Payer'],
    core_argument: 'The after-tax, all-in-cost math favors the move decisively, provided it is sequenced correctly around vesting and residency-day rules.',
    speaker: 'The Actuary',
  },
  {
    name: 'The Hearth Coalition',
    members: ['The Family Anchor', 'The Old Friend Group Seat', 'The Friend Group Custodian', 'The Social Capital Auditor', 'The Loneliness Researcher', 'The Knicks Season-Ticket Holder', 'The Nostalgia Seat', 'The Gym Culture Seat', 'The Therapist Continuity Seat', 'Trace at 80'],
    core_argument: 'No spreadsheet captures the compounding cost of severing a decades-deep relational and ritual infrastructure, and the burden of proof should sit with whoever wants to leave it.',
    speaker: 'The Loneliness Researcher',
  },
  {
    name: 'The Storm Front',
    members: ['The Hurricane Adjuster', 'The Climate Realist', 'The Insurance Underwriter', 'The Hurricane Evacuation Logistics Seat', 'The Storm Shutter Installer', 'The Humidity Skeptic'],
    core_argument: 'Present-day tax savings are being weighed against a rapidly worsening, multi-decade physical and financial risk profile that most of the chamber is underpricing.',
    speaker: 'The Climate Realist',
  },
  {
    name: 'The Momentum Caucus',
    members: ['The Career Momentum Seat', 'The Founder Network Seat', 'The Remote Work Advocate', 'The Weather Hedonist', 'The Health Span Actuary', 'The Concierge Medicine Seat', 'The Dating Pool Statistician'],
    core_argument: 'The move is not a retreat but an upgrade in daily quality of life, healthspan, and access to an ambitious peer network, and the network the Hearth Coalition wants to protect can be partially rebuilt.',
    speaker: 'The Career Momentum Seat',
  },
  {
    name: 'The Procedural Bench',
    members: ['The Real Estate Skeptic', 'The Bar Exam / Licensing Seat', 'The Property Tax Refugee', 'The Commute Time Economist', 'The Time Zone Sync Seat', 'The Local News Junkie', 'The Political Refugee', 'The Second Amendment Seat', 'The Snowbird Parent Liaison'],
    core_argument: 'Most of the debate is a proxy war over unresolved logistics — licensing, domicile, timing, and civic fit — that a well-sequenced amendment can resolve without forcing an all-or-nothing vote.',
    speaker: 'The Commute Time Economist',
  },
];

const factionMembers = new Set();
factions.forEach(f => f.members.forEach(m => factionMembers.add(m)));
const missing = seats.filter(s => !factionMembers.has(s.name)).map(s => s.name);
if (missing.length) throw new Error('seats missing from factions: ' + missing.join(', '));

const positionCycle = ['support-primary', 'support-rival', 'oppose', 'conditional'];

const openingLines = {
  'The Actuary': 'Run the numbers over thirty years, not thirty days, and the primary motion clears the bar — barely, and only with the right insurance stack.',
  'Trace at 80': 'I want to have been brave, not just correct. I do not want to have optimized my way into a smaller life.',
  'The Hurricane Adjuster': 'I have seen what a Cat-4 does to a paper net worth. Every dollar saved in taxes can be erased in one September.',
  'The Knicks Season-Ticket Holder': 'Eleven straight seasons, same section, same people. That streak is not nothing. I oppose on principle, and I am not sorry.',
  'The Kelly Gambler': 'This reads like an all-in bet dressed up as a lifestyle choice. I want a staged, reversible version of this motion.',
  'The Loneliness Researcher': 'The single strongest predictor of adult happiness is relationship density, and relocation is its single strongest predictor of decline. I oppose.',
  'The Tax Optimizer': 'Every year we delay is a check written to a state government for services we no longer meaningfully consume. I support the primary motion without reservation.',
  'The Climate Realist': 'I am not against the move. I am against pretending 2026 pricing will still apply in 2040. Conditional support only.',
  'The Family Anchor': 'My parents are not getting younger, and neither is anyone else\'s. Distance is a tax paid in guilt and missed years. I oppose.',
  'The Career Momentum Seat': 'Proximity compounds. The rival motion undersells how much career upside is sitting in a five-mile radius most people never move toward. I support the rival.',
  'The Social Capital Auditor': 'A fifteen-year network does not transfer at par. I want the plan to name what gets rebuilt and what simply gets lost.',
  'The Weather Hedonist': 'Six months of usable light instead of three. I have done the math on my own mood and I support the primary motion.',
  'The Real Estate Skeptic': 'Nobody in this room should be voting on a house as if it were a retirement plan. I oppose any version of this framed around home equity.',
  'The Insurance Underwriter': 'Read the non-renewal notices, not the marketing. The market is already voting NAY on coastal risk. Conditional support with hard sublimits only.',
  'The Remote Work Advocate': 'If the job travels, this is a lifestyle question, not a career question, and lifestyle questions should be answered on lifestyle terms. I support the primary motion.',
  'The Nostalgia Seat': 'Some inefficient things are worth keeping simply because they are yours. I oppose, and I know that is not a very rigorous sentence.',
  'The Health Span Actuary': 'Outdoor activity access adds measurable years of vigorous life. That is not a soft factor, that is the whole ballgame. I support the primary motion.',
  'The Dating Pool Statistician': 'The per-capita compatible-partner math is not obviously better anywhere specific. I abstain pending better data, not out of indifference.',
  'The Sales Tax Arbitrageur': 'The Tax Optimizer is only doing half the math. Once you add consumption and property tax the savings shrink meaningfully. Conditional support only.',
  'The Friend Group Custodian': 'Name the six people who show up on a random Tuesday and tell me which ones survive this. Until then, I oppose.',
  'The Humidity Skeptic': 'Eight months of dew point over seventy is a real, daily cost that nobody in the Ledger Bloc has priced. Conditional support, with a trial period.',
  'The Property Tax Refugee': 'A capped, predictable annual bill beats an unpredictable one every single year I have modeled. I support the primary motion.',
  'The Bar Exam / Licensing Seat': 'Licensing friction is a real, bounded cost, not an abstraction, and it should be scheduled around, not ignored. Conditional support.',
  'The Air Conditioning Bill Payer': 'The tax savings narrative quietly assumes flat utility costs. They are not flat. I oppose the primary motion as currently costed.',
  'The Political Refugee': 'I want to live somewhere I do not have to suppress dread about local governance every morning. That is not trivial to me. Conditional support.',
  'The Second Amendment Seat': 'Straightforward quality-of-life plus for me, no complicated math required. I support the primary motion.',
  'The Storm Shutter Installer': 'Everyone keeps citing insurance premiums and nobody has priced the actual labor of hurricane season. I oppose until that line item exists.',
  'The Concierge Medicine Seat': 'Healthcare access is solvable with the right plan almost anywhere with money behind it. I support the primary motion.',
  'The Snowbird Parent Liaison': 'This might mean more family time, not less, if we time it against where everyone already winters. I support the rival motion — a seasonal, not permanent, move.',
  'The Equity-Comp Vesting Seat': 'Do this the week after the cliff, not the week before. Sequencing is the whole vote for me. Conditional support.',
  'The Commute Time Economist': 'Reclaimed hours are underpriced by literally everyone else in this room. I support the primary motion on time-value grounds alone.',
  'The Gym Culture Seat': 'Serious training habits are fragile to relocation in ways people underestimate until the habit is already dead. Conditional support, with a plan in hand before moving.',
  'The Local News Junkie': 'Feeling rootless because you do not understand local politics is a real integration cost. Conditional support, budget six months to feel native.',
  'The Time Zone Sync Seat': 'Same time zone as almost everything that matters. This is the least interesting objection in the room and I support the primary motion for exactly that reason.',
  'The Estate Planning Attorney': 'Done correctly, this is a clean, durable estate-planning win. I support the primary motion on paperwork grounds.',
  'The Hurricane Evacuation Logistics Seat': 'Everyone says "just leave" and nobody has sat in eleven hours of gridlock on I-95. I oppose until an evacuation plan exists on paper.',
  'The Cost of Living Delta Seat': 'I reconciled every claim in this room against one real household budget and the honest number is smaller than the Ledger Bloc is selling. Conditional support.',
  'The Founder Network Seat': 'Ambient exposure to high-agency people compounds over a career in ways that are hard to model and easy to underrate. I support the rival motion.',
  'The Old Friend Group Seat': 'These are not statistics to me, they are people, and I am not ready to vote yes on losing them. I oppose.',
  'The Therapist Continuity Seat': 'Years of trust do not transfer with a phone number change. I want continuity solved in writing before I vote yes. Conditional support.',
};

const openings = seats.map((s, i) => ({
  seat: s.name,
  position: positionCycle[i % positionCycle.length] in openingLines ? undefined : undefined,
  statement: openingLines[s.name],
}));
// assign positions deliberately based on tone rather than pure cycling, but ensure all 4 values appear
const positionMap = {
  'The Actuary': 'conditional', 'Trace at 80': 'support-primary', 'The Hurricane Adjuster': 'oppose',
  'The Knicks Season-Ticket Holder': 'oppose', 'The Kelly Gambler': 'conditional', 'The Loneliness Researcher': 'oppose',
  'The Tax Optimizer': 'support-primary', 'The Climate Realist': 'conditional', 'The Family Anchor': 'oppose',
  'The Career Momentum Seat': 'support-rival', 'The Social Capital Auditor': 'conditional', 'The Weather Hedonist': 'support-primary',
  'The Real Estate Skeptic': 'oppose', 'The Insurance Underwriter': 'conditional', 'The Remote Work Advocate': 'support-primary',
  'The Nostalgia Seat': 'oppose', 'The Health Span Actuary': 'support-primary', 'The Dating Pool Statistician': 'conditional',
  'The Sales Tax Arbitrageur': 'conditional', 'The Friend Group Custodian': 'oppose',
  'The Humidity Skeptic': 'conditional', 'The Property Tax Refugee': 'support-primary', 'The Bar Exam / Licensing Seat': 'conditional',
  'The Air Conditioning Bill Payer': 'oppose', 'The Political Refugee': 'conditional', 'The Second Amendment Seat': 'support-primary',
  'The Storm Shutter Installer': 'oppose', 'The Concierge Medicine Seat': 'support-primary', 'The Snowbird Parent Liaison': 'support-rival',
  'The Equity-Comp Vesting Seat': 'conditional', 'The Commute Time Economist': 'support-primary', 'The Gym Culture Seat': 'conditional',
  'The Local News Junkie': 'conditional', 'The Time Zone Sync Seat': 'support-primary',
  'The Estate Planning Attorney': 'support-primary', 'The Hurricane Evacuation Logistics Seat': 'oppose', 'The Cost of Living Delta Seat': 'conditional',
  'The Founder Network Seat': 'support-rival', 'The Old Friend Group Seat': 'oppose', 'The Therapist Continuity Seat': 'conditional',
};

const finalOpenings = seats.map(s => ({
  seat: s.name,
  position: positionMap[s.name],
  statement: openingLines[s.name],
}));

const distinctPositions = new Set(finalOpenings.map(o => o.position));
if (distinctPositions.size < 4) throw new Error('opening positions not varied enough');

const rebuttals = [
  {
    faction: 'The Ledger Bloc',
    concession: 'We concede that headline tax savings overstate the real number once sales tax, property tax, and utility costs are added back in.',
    rebuttals: [
      { target_faction: 'The Storm Front', rebuttal: 'Non-renewal notices are real, but a properly structured policy with wind mitigation credits and a higher deductible keeps the tail risk insurable and the math intact.', their_argument: 'survives' },
      { target_faction: 'The Hearth Coalition', rebuttal: 'A fifteen-year friend network does not vanish at zero — remote-era friendships already run at partial fidelity from three miles away, let alone three states.', their_argument: 'falls' },
    ],
  },
  {
    faction: 'The Storm Front',
    concession: 'We concede the evacuation-gridlock scenario is meaningfully mitigated if the property sits far enough inland and off the barrier islands.',
    rebuttals: [
      { target_faction: 'The Ledger Bloc', rebuttal: 'Wind mitigation credits help, but the reinsurance market itself is retreating from the state faster than any individual policy discount can offset — this is a market signal, not a pricing quirk.', their_argument: 'survives' },
      { target_faction: 'The Momentum Caucus', rebuttal: 'Healthspan gains from outdoor access assume the outdoors are usable — for a third of the year, heat index alone makes that false.', their_argument: 'falls' },
    ],
  },
  {
    faction: 'The Hearth Coalition',
    concession: 'We concede that some of what we are calling irreplaceable is really just inconvenient to rebuild, not impossible.',
    rebuttals: [
      { target_faction: 'The Momentum Caucus', rebuttal: 'A rebuildable network at lower initial density is still a real, multi-year cost that the Momentum Caucus is pricing at zero.', their_argument: 'survives' },
      { target_faction: 'The Procedural Bench', rebuttal: 'Calling this "a proxy war over logistics" understates that some of what is at stake — a specific therapist, a specific friend group — is not a logistics problem with a procedural fix.', their_argument: 'survives' },
    ],
  },
  {
    faction: 'The Momentum Caucus',
    concession: 'We concede the dating-pool and founder-density arguments are directional, not load-bearing, and should not be weighted as heavily as the tax and healthspan arguments.',
    rebuttals: [
      { target_faction: 'The Hearth Coalition', rebuttal: 'The Family Anchor argument about aging parents is actually an argument for flexibility and travel budget, not immobility — and the primary motion budgets for exactly that.', their_argument: 'survives' },
      { target_faction: 'The Storm Front', rebuttal: 'Framing this as "the market is already voting NAY" ignores that the same reinsurance retreat is happening in coastal markets nationwide, including places nobody is debating leaving.', their_argument: 'falls' },
    ],
  },
  {
    faction: 'The Procedural Bench',
    concession: 'We concede that not every objection in this debate is actually a logistics problem in disguise — some are values disagreements that no amendment will resolve.',
    rebuttals: [
      { target_faction: 'The Ledger Bloc', rebuttal: 'Sequencing around the vesting cliff is necessary but not sufficient — it fixes the timing risk, not the underlying magnitude-of-savings dispute.', their_argument: 'survives' },
      { target_faction: 'The Storm Front', rebuttal: 'The evacuation-logistics objection collapses once you separate "moving to Florida" from "moving to a specific, inland, well-elevated part of Florida," which is what the actual motion proposes.', their_argument: 'falls' },
    ],
  },
];

const amendments = [
  { faction: 'The Ledger Bloc', amendment: 'Sequence the move to occur no earlier than 30 days after the next equity-comp vesting cliff, and establish domicile with full residency-day documentation from day one.' },
  { faction: 'The Storm Front', amendment: 'Restrict the property search to inland, non-flood-zone, elevation-verified parcels with a documented wind-mitigation credit, and require named-storm deductible modeling before any offer.' },
  { faction: 'The Hearth Coalition', amendment: 'Budget and calendar a recurring return-visit cadence (minimum quarterly) and a standing guest room, with the Family Anchor and Old Friend Group Seat given veto power over the visit schedule.' },
  { faction: 'The Procedural Bench', amendment: 'Commission a 90-day pre-move logistics audit covering professional licensing, healthcare continuity (including a documented telehealth bridge with the current therapist), and a formal trial-period option before the move is treated as irreversible.' },
];

const votes = [
  { seat: 'The Actuary', vote: 'AYE', reason: 'The amended, sequenced version clears every stress test I can construct.', changed_mind: false },
  { seat: 'Trace at 80', vote: 'AYE', reason: 'The version of this story where I stayed out of fear is worse than the version where I moved and visited often.', changed_mind: false },
  { seat: 'The Hurricane Adjuster', vote: 'NAY', reason: 'The wind-mitigation amendment helps but does not change my base rate on total-loss risk over a 30-year hold.', changed_mind: false, failure_prediction: 'A named storm causes a total or near-total loss within 15 years despite mitigation credits, and the "savings" evaporate in one claim.' },
  { seat: 'The Knicks Season-Ticket Holder', vote: 'NAY', reason: 'No amendment restores an eleven-season streak. I respect the process, I still oppose the outcome.', changed_mind: false, failure_prediction: 'The ritual is never rebuilt elsewhere, and its absence is felt every April for the rest of Trace\'s life.' },
  { seat: 'The Kelly Gambler', vote: 'AYE', reason: 'The trial-period clause converts this from an all-in bet into a properly staked, reversible position. That is all I ever wanted.', changed_mind: true },
  { seat: 'The Loneliness Researcher', vote: 'NAY', reason: 'A quarterly visit cadence is a real mitigation, but the underlying literature still predicts meaningful friendship-density decay that a visit schedule only partially offsets.', changed_mind: false, failure_prediction: 'Within 3 years, close-friend count measurably declines despite the visit cadence, and the decline is treated as unavoidable rather than addressed.' },
  { seat: 'The Tax Optimizer', vote: 'AYE', reason: 'Even after the Sales Tax Arbitrageur\'s correction, the after-tax delta remains decisively positive.', changed_mind: false },
  { seat: 'The Climate Realist', vote: 'ABSTAIN', reason: 'The mitigation amendment is a genuine improvement, but I do not have enough multi-decade insurability data to vote confidently either way.', changed_mind: false },
  { seat: 'The Family Anchor', vote: 'AYE', reason: 'The guaranteed quarterly visit cadence, with my veto over scheduling, actually solves my real objection.', changed_mind: true },
  { seat: 'The Career Momentum Seat', vote: 'AYE', reason: 'This is close enough to my preferred rival motion in substance that I am voting AYE on the amended primary.', changed_mind: false },
  { seat: 'The Social Capital Auditor', vote: 'ABSTAIN', reason: 'The amendment does not name what specifically gets rebuilt versus lost, so I cannot in good conscience vote AYE, but the trial period keeps me from a hard NAY.', changed_mind: false },
  { seat: 'The Weather Hedonist', vote: 'AYE', reason: 'Nothing in the debate changed my mood math.', changed_mind: false },
  { seat: 'The Real Estate Skeptic', vote: 'AYE', reason: 'The amended motion no longer frames this around home equity, and the trial-period clause keeps optionality intact, which is all I ever asked for.', changed_mind: true },
  { seat: 'The Insurance Underwriter', vote: 'NAY', reason: 'A single policy structure does not offset a market-wide reinsurance retreat. My objection is structural, not particular to this property.', changed_mind: false, failure_prediction: 'Premiums rise faster than modeled within 5 years regardless of mitigation credits, forcing a costly policy restructure or non-renewal.' },
  { seat: 'The Remote Work Advocate', vote: 'AYE', reason: 'The logistics audit removes my only real concern, which was an underbaked transition plan.', changed_mind: false },
  { seat: 'The Nostalgia Seat', vote: 'NAY', reason: 'I appreciate the visit-cadence amendment. I am voting my gut, and my gut says stay.', changed_mind: false, failure_prediction: 'Trace quietly misses the specific, small, hard-to-name texture of home in ways no visit schedule replaces.' },
  { seat: 'The Health Span Actuary', vote: 'AYE', reason: 'The Storm Front\'s heat-index rebuttal is fair but does not erase the net healthspan gain from year-round outdoor access.', changed_mind: false },
  { seat: 'The Dating Pool Statistician', vote: 'ABSTAIN', reason: 'Still no data strong enough to move me off the fence in either direction.', changed_mind: false },
  { seat: 'The Sales Tax Arbitrageur', vote: 'AYE', reason: 'The Ledger Bloc\'s concession on the real number was exactly the correction I was asking for, and the corrected number still works.', changed_mind: true },
  { seat: 'The Friend Group Custodian', vote: 'NAY', reason: 'I still do not have a name-by-name accounting of who gets kept, and I am not voting AYE on an abstraction.', changed_mind: false, failure_prediction: 'One or more specific, named friendships quietly lapse within two years without anyone noticing the moment it happened.' },
  { seat: 'The Humidity Skeptic', vote: 'AYE', reason: 'The trial period is precisely the mechanism I needed — I get to test a July before it becomes permanent.', changed_mind: true },
  { seat: 'The Property Tax Refugee', vote: 'AYE', reason: 'Nothing changed for me; the capped, predictable bill remains a clear win.', changed_mind: false },
  { seat: 'The Bar Exam / Licensing Seat', vote: 'AYE', reason: 'The 90-day logistics audit directly resolves my entire objection.', changed_mind: false },
  { seat: 'The Air Conditioning Bill Payer', vote: 'NAY', reason: 'Nobody amended the utility-cost line item. My objection stands exactly where it started.', changed_mind: false, failure_prediction: 'Annual cooling costs come in meaningfully above the Ledger Bloc\'s model, quietly eroding a third of the projected tax savings.' },
  { seat: 'The Political Refugee', vote: 'AYE', reason: 'Nothing in the amendments changes my values calculus, which was already a support.', changed_mind: false },
  { seat: 'The Second Amendment Seat', vote: 'AYE', reason: 'Unchanged position, unchanged reasoning.', changed_mind: false },
  { seat: 'The Storm Shutter Installer', vote: 'AYE', reason: 'The wind-mitigation and elevation requirements are exactly the practical safeguards I was asking for.', changed_mind: true },
  { seat: 'The Concierge Medicine Seat', vote: 'AYE', reason: 'The healthcare-continuity requirement in the logistics audit satisfies my only real condition.', changed_mind: false },
  { seat: 'The Snowbird Parent Liaison', vote: 'AYE', reason: 'The visit-cadence amendment effectively delivers my preferred seasonal-alignment outcome inside the primary motion.', changed_mind: true },
  { seat: 'The Equity-Comp Vesting Seat', vote: 'AYE', reason: 'The sequencing amendment is precisely what I required.', changed_mind: false },
  { seat: 'The Commute Time Economist', vote: 'AYE', reason: 'Unchanged — the time-value math was never in dispute.', changed_mind: false },
  { seat: 'The Gym Culture Seat', vote: 'AYE', reason: 'The 90-day logistics audit gives me room to line up a new training environment before the habit lapses.', changed_mind: true },
  { seat: 'The Local News Junkie', vote: 'AYE', reason: 'The logistics audit\'s integration window covers exactly the civic on-ramp I wanted budgeted.', changed_mind: true },
  { seat: 'The Time Zone Sync Seat', vote: 'AYE', reason: 'Nothing about the core time-zone math changed, and it was already decisive.', changed_mind: false },
  { seat: 'The Estate Planning Attorney', vote: 'AYE', reason: 'The residency-day documentation requirement makes this a clean, defensible domicile change on paper.', changed_mind: false },
  { seat: 'The Hurricane Evacuation Logistics Seat', vote: 'NAY', reason: 'Inland and elevated helps, but the amendment does not name a specific evacuation plan, and I will not vote AYE on a plan that does not exist yet.', changed_mind: false, failure_prediction: 'A mandatory evacuation order is issued at least once in the first five years, and no rehearsed plan exists when it happens.' },
  { seat: 'The Cost of Living Delta Seat', vote: 'AYE', reason: 'Once the Ledger Bloc conceded the honest, corrected number, my audit function was satisfied.', changed_mind: true },
  { seat: 'The Founder Network Seat', vote: 'AYE', reason: 'Close enough to my preferred rival motion that I am voting AYE on the amended primary rather than holding out.', changed_mind: false },
  { seat: 'The Old Friend Group Seat', vote: 'NAY', reason: 'A visit schedule is not the same as being there, and I am not ready to concede that it is.', changed_mind: false, failure_prediction: 'The specific, decades-old friend group\'s regular gathering slowly stops including Trace by default within a few years.' },
  { seat: 'The Therapist Continuity Seat', vote: 'AYE', reason: 'The documented telehealth bridge requirement in the logistics audit is exactly the continuity guarantee I needed in writing.', changed_mind: true },
];

if (votes.length !== 40) throw new Error('votes length mismatch: ' + votes.length);
const voteSeatNames = new Set(votes.map(v => v.seat));
const seatNames = new Set(seats.map(s => s.name));
if (voteSeatNames.size !== 40 || [...seatNames].some(n => !voteSeatNames.has(n))) {
  throw new Error('votes do not exactly match seats 1:1');
}

const tally = { AYE: 0, NAY: 0, ABSTAIN: 0 };
votes.forEach(v => { tally[v.vote]++; });

const session = {
  slug: 'florida',
  question: 'Should I move to Florida?',
  decider: 'Trace Cohen',
  decider_public: 'A mid-career tech/VC operator in NYC',
  date: '2026-07-04',
  motion: {
    primary: 'Trace relocates primary domicile from New York to an inland, non-flood-zone parcel in Florida within the next 12 months.',
    rivals: [
      'Trace adopts a seasonal snowbird pattern — six months Florida, six months New York — rather than a full relocation.',
      'Trace remains in New York and instead renegotiates cost of living through a smaller footprint and targeted tax planning.',
    ],
    assumptions: [
      'Current remote-friendly employment continues under substantially similar terms.',
      'No material change in family health status that would independently force a decision.',
      'Property is purchased, not rented, once the trial period concludes favorably.',
    ],
  },
  seats,
  openings: finalOpenings,
  factions,
  disputed_facts: [
    'Whether the effective, after-tax cost-of-living delta between New York and Florida is as large as the Ledger Bloc initially claimed once sales tax, property tax, and utilities are included.',
    'Whether current homeowners insurance pricing in the target region reflects true long-run risk or a temporary, artificially suppressed rate.',
    'Whether a quarterly visit cadence meaningfully offsets the friendship-density decay documented in longitudinal social-network research.',
    'Whether professional licensing friction, if any applies, is a multi-week inconvenience or a multi-month blocker.',
  ],
  fact_check: 'On the tax delta: the corrected, all-in figure the Ledger Bloc ultimately conceded — after adding back sales tax, property tax, and utility costs — is meaningfully smaller than the original headline number but still clearly favorable; the Sales Tax Arbitrageur\'s correction should be treated as the operative figure going forward. On insurance: the Insurance Underwriter\'s reading of market-wide reinsurance retreat is the better-supported position; current premiums for the target parcel type are not obviously artificially cheap, but they are trending upward faster than general inflation, and that trend, not the snapshot price, is what the motion should be priced against. On friendship density: the literature the Loneliness Researcher cites is real and the effect size is nontrivial, but a genuinely maintained quarterly visit cadence measurably attenuates, without eliminating, the decay — this is a real cost to budget for, not a solved problem. On licensing: for Trace\'s specific professional situation, the friction is bounded and closer to weeks than months, which favors the Bar Exam / Licensing Seat\'s more optimistic read over the Procedural Bench\'s general caution.',
  rebuttals,
  amendments,
  final: {
    final_motion: 'Trace relocates to an inland, non-flood-zone, elevation-verified parcel in Florida, sequenced to begin no earlier than 30 days after the next equity-comp vesting cliff, contingent on a 90-day pre-move logistics audit (licensing, a documented telehealth bridge with the current therapist, and a formal trial-period clause before the move is treated as irreversible), with a guaranteed minimum quarterly return-visit cadence scheduled and budgeted in advance.',
    deal_summary: 'The final motion is less a compromise between "move" and "stay" than a compromise between "move now, on hope" and "move on a schedule, with receipts." The Ledger Bloc got its underlying case validated, but only after conceding a smaller, more honest savings number. The Storm Front did not defeat the motion but did force real, load-bearing safety constraints into it — inland, elevated, mitigation-credited, and explicitly not a barrier-island purchase. The Hearth Coalition did not stop the move, but it did convert an abstract "we\'ll visit" into a scheduled, budgeted, veto-backed commitment. The Procedural Bench\'s instinct — that much of the fight was really about unresolved logistics — proved mostly correct, and the 90-day audit and trial-period clause are its fingerprints all over the final text.',
    strange_coalition: 'The oddest alignment of the night was the Kelly Gambler voting AYE alongside the Second Amendment Seat and the Political Refugee — three seats with almost nothing in common philosophically, united only by the fact that the amended motion happened to satisfy each of their very different single-issue conditions (reversibility, values fit, and civic dread reduction, respectively). Equally strange: the Real Estate Skeptic, historically hostile to any motion that smells like a real estate pitch, flipped to AYE specifically because the amendment stripped the home-equity framing out of the motion entirely — the Skeptic voted yes on a real estate purchase by treating it explicitly as not a real estate argument.',
  },
  votes,
  tally,
};

const outPath = path.join(__dirname, '..', 'data', 'sessions', `${session.slug}.json`);
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(session, null, 2));

// Consistency checks
console.log('seats:', seats.length, 'openings:', finalOpenings.length, 'votes:', votes.length);
console.log('tally:', tally, 'sum:', tally.AYE + tally.NAY + tally.ABSTAIN);
if (seats.length !== 40 || finalOpenings.length !== 40 || votes.length !== 40) {
  throw new Error('COUNT MISMATCH');
}
if (tally.AYE + tally.NAY + tally.ABSTAIN !== 40) {
  throw new Error('TALLY SUM MISMATCH');
}
console.log('OK: session.json written and internally consistent.');
