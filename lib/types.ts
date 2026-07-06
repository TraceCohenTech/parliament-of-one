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
  slug?: string;
  subtitle?: string;
  question: string;
  decider: string;
  decider_public?: string;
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
