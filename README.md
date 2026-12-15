# athul v.r. — personal site

Static site built with [Astro](https://astro.build). Zero client framework; about 8 KB of JavaScript in total
(the scheduler figure, theme toggle, section reveals and the copy-email button).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check (types) + static build into dist/
npm run preview   # serve dist/
```

## Where things live

| What | File |
| --- | --- |
| Name, links, education, interests, "next on my list" | `src/data/site.ts` |
| Projects (homepage cards + metrics) | `src/data/projects.ts` |
| Awards, events, roles | `src/data/activities.ts` |
| Case studies | `src/pages/work/extractionlab.astro`, `src/pages/work/nvtracker.astro` |
| Portrait | `src/assets/athul.jpg` (optimised to WebP at build time) |
| Design tokens (colours, type, spacing, motion) | `src/styles/global.css` |
| The scheduler figure | `src/components/Scheduler.astro` |
| OG image / favicons | `public/og.png`, `public/favicon.svg`, `public/*.png` |

### Add a project

Append an object to `projects` in `src/data/projects.ts`. Pick a `status`
(`completed | prototype | experimental | in-progress | planned`) and a `glyph`
(one of the small diagrams in `src/components/Glyph.astro`, or add a new one).
Only put numbers in `metrics` that come from an artifact in the repo, and keep
the `caveat` honest. Set `featured` + `caseStudy` only if you also add a page
under `src/pages/work/`.

### Add an award or event

Prepend to `awards` or `events` in `src/data/activities.ts`. Awards are placings; events are
participation (`Selected`, `Participant`, `Built`).

### Add a résumé

Put the PDF in `public/` and set `links.resume` in `src/data/site.ts`
(e.g. `'/athul-vr-resume.pdf'`). The link appears automatically.

## Deploying (Vercel)

`vercel.json` pins the framework (Astro), build command and `dist/` output, so it
replaces the old static-site settings.

1. Push this directory to the GitHub repo connected to the existing Vercel project
   (`Athullvr/My-portfolio`), or run `vercel link` here and pick the existing `my-portfolio` project.
2. Optionally set `SITE_URL` (e.g. a custom domain) in the Vercel project's environment variables.
   Without it, canonical and Open Graph URLs use Vercel's production domain automatically.
3. Deploy. Check that `/`, `/work/extractionlab` and `/work/nvtracker` load, and that an unknown
   path shows the custom 404.

## Motion & accessibility notes

- Every animation respects `prefers-reduced-motion`. Under reduced motion the scheduler shows a
  static frame and only advances when "Send a request" is pressed.
- Content is fully visible without JavaScript (reveals are gated on a `.js` class).
- The scheduler pauses when off-screen or when the tab is hidden, and stops by itself once idle.
- Text colours meet WCAG AA (4.5:1) on both themes; chart colours were validated for colour-vision
  deficiencies.
