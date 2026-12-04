# Academy K

Marketing site for Academy K by Uncertain Systems. Deployed at [academy-k.com](https://academy-k.com) on Vercel.

Academy K runs 4-week cohort courses in three tracks: Quantum Computing, AI / SI, and Thermodynamic Computing. Each student gets a personal Grok Bot tutor on Discord, plus one live call a week with the head tutor. Uncertain Systems verifies what students actually learned. The site explains the courses and collects waitlist signups.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack for dev)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Math rendering:** KaTeX
- **Waitlist:** Client-side form posts to FormSubmit (email forwarding service, no backend)
- **Backend:** None. Fully static except for one Edge API route (`/api/qec-lab`) used by partner preview pages.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000 (Turbopack)
npm run build    # Static export
npm run start    # Serve the build
```

Requires Node 20+.

### Environment variables

Copy `.env.example` to `.env.local` and fill in values as needed. All variables are optional and have defaults.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL for metadata and OG images. Defaults to `https://academy-k.com`. |
| `NEXT_PUBLIC_WAITLIST_ENDPOINT` | Waitlist form endpoint. Defaults to the FormSubmit token endpoint. |
| `LLM_API_KEY` | API key for the QEC lab assistant (partner preview). |
| `LLM_MODEL` | Model name for QEC lab. Defaults to `gpt-4o-mini`. |
| `LLM_BASE_URL` | Base URL for the LLM API. Defaults to `https://api.openai.com/v1`. |

## Deployment

The site is deployed on Vercel:

- **Production:** Pushes to `main` deploy to [academy-k.com](https://academy-k.com).
- **Preview:** Each PR gets a preview deployment.

No special configuration is needed. The site is fully static; Vercel auto-detects Next.js.

## Content

All site copy lives in `content/`:

| File | What it contains |
| --- | --- |
| `content/tracks.ts` | The three tracks: hook, audience, prerequisites, format, modules, outcomes, FAQ. |
| `content/types.ts` | TypeScript types for `Track`, `Module`, `Faq`. |
| `content/site.ts` | Site name, URL, contact, outbound links, and `offer` (weeks, live call, seats, prices, cohort window). |
| `content/modules/thermodynamic.ts` | Detailed module content for `/learn/thermodynamic` theory pages. |
| `content/problems/` | Problem catalog for each track (one file per track). |
| `content/qec/outline.md` | QEC course proposal outline (partner preview). |

### Editing tracks

Edit `content/tracks.ts`. Each track has:
- `slug`, `title`, `short` (nav label), `tagline`
- `hook` (Kardashev-themed intro paragraph)
- `audience`, `prerequisites`
- `modules` array (each with `week`, `title`, `summary`, `proof`)
- `outcomes`, `faq`

Add or change a module and every page (track detail, catalog table, module counts) updates automatically.

### Commercial facts

Prices, seat count, cohort window, and "one live call a week" are defined in `content/site.ts` under `offer`. Change them there.

## Routes

| Path | Description |
| --- | --- |
| `/` | Home |
| `/tracks` | Track catalog |
| `/tracks/[slug]` | Individual track page |
| `/method` | How learning works |
| `/enrol` | How enrolment works |
| `/about` | About, links to Observatory-K |
| `/faq` | General FAQ |
| `/waitlist` | Waitlist signup form |
| `/problems` | Problem catalog index |
| `/problems/[track]` | Problems for a track |
| `/problems/[track]/[problem]` | Individual problem page |
| `/learn/thermodynamic` | Theory pages for thermodynamic computing |
| `/p/*` | Partner preview pages |
| `/api/qec-lab` | Edge API for QEC lab assistant |

## Notes

- **`/learn` pages are unlinked and noindexed.** They are reachable by direct link only. `robots.ts` disallows `/learn/`.
- **Partner preview pages under `/p/` are noindexed** via `X-Robots-Tag` headers.
- **Live call count:** Site copy should always say "one live call a week" (defined in `offer.liveCall`).

## Repo layout

```
app/                   Next.js App Router pages and API routes
  api/qec-lab/         Edge API for QEC lab assistant
  learn/               Theory pages (noindexed)
  p/                   Partner preview pages (noindexed)
  problems/            Problem catalog pages
  tracks/              Track pages
  ...                  Other pages (home, about, enrol, faq, method, waitlist)
assets/fonts/          OG image fonts (IBM Plex Mono, IBM Plex Serif)
components/            React components
  home/                Homepage sections
  learn/               Learn page components
  pages/               Page-specific components
  problems/            Problem page components
  qec/                 QEC preview components
  tracks/              Track page components
content/               Site copy and data
  modules/             Detailed module content
  problems/            Problem definitions per track
  qec/                 QEC course proposal
lib/                   Utilities (cn, nav, og image helpers, pricing, utm, waitlist validation)
public/                Static assets
  p/                   Partner preview static HTML and assets
  qec/                 QEC demo videos
```
