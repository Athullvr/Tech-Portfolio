/**
 * Project data. To add a project, append an object to `projects`.
 * Every number here was checked against the repo's own reports/tests
 * (Dec 2026). If you update a number, update it from an artifact, not memory.
 */

export type Status = 'completed' | 'prototype' | 'experimental' | 'in-progress' | 'planned';

export const statusLabel: Record<Status, string> = {
  completed: 'Completed',
  prototype: 'Working prototype',
  experimental: 'Experimental',
  'in-progress': 'In progress',
  planned: 'Planned',
};

export type Glyph = 'extraction' | 'ledger' | 'range' | 'memory' | 'scout' | 'batch';

export interface Metric {
  label: string;
  value: string;
  /** Optional "from" value, rendered as from → value */
  from?: string;
}

export interface Project {
  slug: string;
  name: string;
  /** The question the project tries to answer — used as the headline. */
  question: string;
  category: string;
  status: Status;
  statusNote?: string;
  date: string;
  summary: string;
  /** What I personally did — important for team projects. */
  role?: string;
  stack: string[];
  metrics?: Metric[];
  /** Honest limitations shown next to the results. */
  caveat?: string;
  links: { label: string; href: string }[];
  featured?: 'research' | 'product';
  caseStudy?: string;
  glyph: Glyph;
}

export const projects: Project[] = [
  {
    slug: 'extractionlab',
    name: 'ExtractionLAB',
    question: 'Can a small adapter make a 1.5B model return valid JSON — and what does serving it cost?',
    category: 'Machine learning · LLM fine-tuning & inference',
    status: 'completed',
    statusNote: 'Study complete, Dec 2026',
    date: 'Dec 2026',
    summary:
      'Fine-tuned Qwen2.5-1.5B-Instruct with QLoRA (4-bit NF4, LoRA r=16) on the interfaze-ai/SOB extraction dataset using one Kaggle T4. Compared adapter and base model on the same 100 validation records, then served the adapter with SGLang on a 6 GB laptop GPU to see how concurrency, prompt length and KV-cache pressure change throughput.',
    stack: ['PyTorch', 'Transformers', 'PEFT / QLoRA', 'bitsandbytes', 'SGLang', 'jsonschema', 'pytest'],
    metrics: [
      { label: 'Strict JSON validity', from: '3%', value: '99%' },
      { label: 'Schema validity', from: '3%', value: '97%' },
      { label: 'Leaf-entity F1', from: '0.03', value: '0.76' },
      { label: 'Throughput, 1 → 4 concurrent', value: '2.75×' },
    ],
    caveat:
      '100 records, one dataset, one training run (~0.2 epoch). Most base-model failures were JSON wrapped in Markdown fences, which the strict parser rejects by design.',
    links: [{ label: 'GitHub', href: 'https://github.com/Athullvr/ExtractionLAB' }],
    featured: 'research',
    caseStudy: '/work/extractionlab',
    glyph: 'extraction',
  },
  {
    slug: 'nvtracker',
    name: 'NVTracker',
    question: 'When many customers share one GPU deployment, who used what — and was it profitable?',
    category: 'Backend software · cost & billing for AI services',
    status: 'prototype',
    statusNote: 'v0.1 · Stripe export in test mode',
    date: 'Dec 2026',
    summary:
      'A financial control plane for inference providers. It ingests per-request token usage and GPU cost windows, splits each window’s cost across customers, reconciles that cost against versioned per-token prices to get gross margin, and exports billable usage to Stripe Billing Meters. It sits next to LiteLLM, OpenCost and Stripe instead of replacing them.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy 2 (async)', 'Alembic', 'PostgreSQL', 'SQLite', 'Stripe API'],
    metrics: [
      { label: 'Cost allocation methods', value: '2' },
      { label: 'Tests on SQLite, all passing', value: '30' },
      { label: 'Tests against real PostgreSQL', value: '4' },
      { label: 'Alembic migrations', value: '8' },
    ],
    caveat:
      'LiteLLM and OpenCost are supported through parsers tested on fixture payloads, not live connections; the vLLM metrics adapter is a stub. Live Stripe mode is deliberately blocked.',
    links: [{ label: 'GitHub', href: 'https://github.com/Athullvr/NVTracker' }],
    featured: 'product',
    caseStudy: '/work/nvtracker',
    glyph: 'ledger',
  },
  {
    slug: 'citadel-predict',
    name: 'Citadel Predict',
    question: 'How many tokens will an agent task use, before the agent runs?',
    category: 'AI agents · cost estimation',
    status: 'experimental',
    statusNote: 'v0.2.0 on PyPI · small training set',
    date: 'Nov 2026',
    summary:
      'Returns a low / expected / high token and USD range for an agent task, from ten features of the task text and its tool list. A gradient-boosted regressor predicts log-tokens; the range comes from leave-one-task-out residual quantiles. Available as a FastAPI service, a Python SDK and CLI, an MCP server and a small web UI, with an append-only PostgreSQL ledger that records predictions against actual usage.',
    stack: ['scikit-learn', 'FastAPI', 'PostgreSQL', 'Alembic', 'MCP', 'Next.js'],
    metrics: [{ label: 'Empirical interval coverage', value: '80%' }],
    caveat:
      'Trained on 80 runs of 20 hand-written tasks with mock tools, one model family. Feedback is stored and scored (MAE, WAPE, bias) but does not retrain the model.',
    links: [
      { label: 'GitHub', href: 'https://github.com/Athullvr/Citadel' },
      { label: 'PyPI', href: 'https://pypi.org/project/citadel-predict/' },
    ],
    glyph: 'range',
  },
  {
    slug: 'celestin',
    name: 'Celestin',
    question: 'What is the smallest context an agent needs to answer from a project’s history?',
    category: 'AI agents · search & memory · team project',
    status: 'experimental',
    statusNote: 'Built at DevDay Exchange Kochi, Oct 2026',
    date: 'Oct 2026',
    summary:
      'A local MCP server that gives coding agents project-scoped memory: chat history and decisions in SQLite, FTS5 keyword search, optional local-embedding search merged with Reciprocal Rank Fusion, and a byte-budgeted context bundle where every item cites its source.',
    role:
      'Built with Anton Kaitharan and Anugrah Vibi. My part: the retrieval core, hybrid semantic search, a PageIndex-style section navigator, and the evaluation harness and experiments.',
    stack: ['Python', 'SQLite FTS5', 'sqlite-vec', 'fastembed', 'MCP'],
    metrics: [
      { label: 'Context size, dev questions', value: '−35%' },
      { label: 'Context size, held-out questions', value: '−22%' },
    ],
    caveat:
      'From a section-margin filter, with no answers lost. Small question sets (~17 per split) over one corpus; PageIndex was only tested with a stand-in model, not a real LLM.',
    links: [{ label: 'GitHub', href: 'https://github.com/anton-kaitharan/celestin' }],
    glyph: 'memory',
  },
  {
    slug: 'skillscout',
    name: 'SkillScout',
    question: 'Should a coding agent load a skill for this task — and can that skill be trusted?',
    category: 'Developer tools · AI agents',
    status: 'in-progress',
    statusNote: 'Pilot · not publicly released',
    date: 'Nov 2026',
    summary:
      'A local stdio MCP server with three read-only tools. prepare_task answers USE, NO_SKILL_NEEDED, REVIEW or AVOID; inspect_skill reports compatibility, a static security scan and audit evidence; doctor checks local setup. Routine tasks take a fast path that skips the catalog, and USE is only returned when a recent audit matches the exact skill revision inspected.',
    stack: ['Python', 'MCP SDK', 'httpx', 'pydantic', 'Typer'],
    caveat:
      'Exercised with Codex CLI on synthetic inputs. Recommendation quality has not been measured yet.',
    links: [{ label: 'GitHub', href: 'https://github.com/Athullvr/SkillScraper' }],
    glyph: 'scout',
  },
];

export const featured = projects.filter((p) => p.featured);
export const others = projects.filter((p) => !p.featured);
