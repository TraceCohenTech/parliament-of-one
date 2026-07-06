import fs from 'fs';
import path from 'path';
import type { Session } from './types';

const SESSIONS_DIR = path.join(process.cwd(), 'data', 'sessions');

/**
 * Reads every session JSON file from data/sessions/ at build time.
 * This module must only be imported from server-side / build-time code
 * (page components, generateStaticParams) — never from 'use client' files.
 */
export function getAllSessions(): Session[] {
  const files = fs.readdirSync(SESSIONS_DIR).filter((f) => f.endsWith('.json'));
  const sessions = files.map((file) => {
    const raw = fs.readFileSync(path.join(SESSIONS_DIR, file), 'utf8');
    const parsed = JSON.parse(raw) as Session;
    // fall back to the filename (minus extension) if slug is missing
    if (!parsed.slug) parsed.slug = file.replace(/\.json$/, '');
    return parsed;
  });
  // newest first
  sessions.sort((a, b) => (a.date < b.date ? 1 : -1));
  return sessions;
}

export function getSessionSlugs(): string[] {
  return getAllSessions().map((s) => s.slug as string);
}

export function getSessionBySlug(slug: string): Session | null {
  const filePath = path.join(SESSIONS_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = JSON.parse(raw) as Session;
  if (!parsed.slug) parsed.slug = slug;
  return parsed;
}

/** Display-safe decider label — never expose the private `decider` field. */
export function displayDecider(session: Session): string {
  return session.decider_public?.trim() || 'Anonymous decider';
}

export function verdict(tally: Session['tally']): 'CARRIED' | 'DEFEATED' | 'HUNG' {
  if (tally.AYE > tally.NAY) return 'CARRIED';
  if (tally.NAY > tally.AYE) return 'DEFEATED';
  return 'HUNG';
}
