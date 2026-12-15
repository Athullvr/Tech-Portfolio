/**
 * Profile + contact information. Everything here was taken from existing
 * material (previous portfolio, resume) or confirmed directly — do not add
 * links that you haven't checked.
 */
export const site = {
  name: 'Athul V.R.',
  shortName: 'Athul',
  role: 'ML & AI Systems Engineering',
  title: 'Athul V.R. — ML & AI Systems Engineering',
  description:
    'Athul V.R. is a second-year CS undergraduate in Kerala who builds practical AI software and researches LLM inference: fine-tuning, serving and benchmarking language models.',
  location: 'Thrissur, Kerala',
  education: {
    degree: 'BTech, Computer Science & Engineering',
    school: 'Christ College of Engineering, Irinjalakuda',
    detail: 'APJ Abdul Kalam Technological University (KTU), 2024 scheme',
    years: '2025 – 2029',
    year: 'Second year',
  },
  links: {
    email: 'athulvr391@gmail.com',
    github: 'https://github.com/Athullvr',
    linkedin: 'https://www.linkedin.com/in/athul-vr-bb67a8379',
    /** X / Twitter profile URL, e.g. 'https://x.com/handle'. Hidden while null. */
    x: 'https://x.com/Athulvroffical' as string | null,
    /** Set to a path in /public (e.g. '/athul-vr-resume.pdf') once an updated resume exists. */
    resume: '/athul-vr-resume.pdf' as string | null,
  },
} as const;

export const interests = [
  'LLM inference & model serving',
  'Fine-tuning & evaluation',
  'Benchmarking under real GPU limits',
  'Cost & capacity of AI infrastructure',
  'Agent memory & developer tooling',
  'Open-source software',
];

/**
 * "Next" — open threads taken from the projects' own future-work sections.
 * Edit freely; keep it to things that are genuinely on your list.
 */
export const next = [
  'Measuring TTFT and per-token latency in ExtractionLAB, which the current serving benchmarks don’t capture.',
  'Evaluating the adapter on the untouched 5,000-record SOB test split instead of a 100-record sample.',
  'Understanding why throughput dropped from 4 to 6 concurrent requests while KV-cache headroom was still left.',
];
