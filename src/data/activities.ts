/**
 * Awards, events and community roles. Add new entries at the top of each list.
 * Keep awards (placed) separate from participation (attended / selected).
 */

export interface Award {
  place: '1st' | '2nd' | '3rd';
  placeLabel: string;
  event: string;
  where: string;
  year: string;
  note?: string;
}

export interface Event {
  name: string;
  where: string;
  year?: string;
  kind: 'Selected' | 'Participant' | 'Built';
  note?: string;
}

export interface Role {
  title: string;
  org: string;
  period?: string;
  note: string;
}

export const awards: Award[] = [
  {
    place: '1st',
    placeLabel: 'First prize',
    event: 'Hackathena',
    where: 'Jyothi Engineering College · national',
    year: '2026',
    note: 'With CascadeNet, a flood-cascade simulation pipeline built by our team.',
  },
  {
    place: '3rd',
    placeLabel: 'Third prize',
    event: 'Astrava',
    where: 'Bengaluru · national',
    year: '2026',
    note: 'Second runner-up, again with CascadeNet.',
  },
  {
    place: '2nd',
    placeLabel: 'Second prize',
    event: 'BeachHack · Hack for Christ',
    where: 'CODE Techletics, Christ College of Engineering · 36 hours',
    year: '2026',
    note: 'An anomaly-detection pipeline for DevOps telemetry.',
  },
  {
    place: '1st',
    placeLabel: 'First prize',
    event: 'Webathon',
    where: 'Christ College of Engineering · 12 hours',
    year: '2025',
  },
];

export const events: Event[] = [
  {
    name: 'Push to Prod',
    where: 'Bengaluru · developer event hosted by Anthropic',
    year: '2026',
    kind: 'Selected',
    note: 'One of 150 selected participants.',
  },
  { name: 'Opus Build', where: 'Bengaluru', kind: 'Participant' },
  { name: 'Opus Day', where: 'Bengaluru', kind: 'Participant' },
  { name: 'All India FOSS Meet', where: 'India', kind: 'Participant' },
  {
    name: 'DevDay Exchange',
    where: 'Kochi',
    year: '2026',
    kind: 'Built',
    note: 'Built Celestin with a team of three.',
  },
  {
    name: 'Codex hackathons',
    where: 'Several events hosted by or associated with Codex',
    kind: 'Participant',
  },
];

/** Other hackathons attended (participation certificates). */
export const alsoAttended = ['HackQuest ’25 (Rajagiri)', 'HackBattle 2025', 'KSSJE HackX 2026', 'IEDC cluster hackathon'];

export const roles: Role[] = [
  {
    title: 'IPR Lead',
    org: 'IEDC · Christ College of Engineering',
    period: '2025 – 26',
    note: 'Ran intellectual-property awareness sessions and helped student teams prepare the college’s IP applications. Also volunteered on the technical team for Belfort of Wall Street (a 30-hour startup simulation) and at the Thrissur district IEDC summit.',
  },
  {
    title: 'Social Media Lead',
    org: 'μLearn · CCE chapter',
    note: 'Runs the chapter’s outreach for events and learning programmes.',
  },
  {
    title: 'Member',
    org: 'FOSS community',
    note: 'Interested in open-source developer tools and community-driven engineering.',
  },
];
