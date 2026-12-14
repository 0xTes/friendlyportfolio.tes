# Teslim Yussuph - Digital Portfolio

The portfolio uses a Digital Field Journal structure with five homepage sections:
Teslim, About, Work, Writing, and Contact. Delivered case-study data remains empty;
two future Prompt Engineering concepts are shown separately as planned and unbuilt.
The current shell is a review baseline, not the final spread interaction or launch design.

## Development

Run commands from `C:\Users\User\teslim-portfolio\teslim-portfolio`.

```sh
npm ci          # Install locked dependencies on a fresh checkout
npm run dev    # http://localhost:3000
npm run lint
npm run build  # Includes TypeScript validation
npm start      # Serve the production build
git diff --check
```

Stack: Next.js 16.3.4 App Router, React 19.2.8, TypeScript, Tailwind CSS 4,
ESLint 9, npm, Turbopack, and React Compiler. No packages were added in Phase 2.
The first development/production compilation needs network access to download
the three Google font families; Next.js serves the built fonts locally.

## Routes

| Route | Responsibility |
| --- | --- |
| `/` | Cover and previews of the working archive |
| `/about` | Editorial introduction, approach, and capabilities |
| `/work` | Delivered-project empty state plus planned/unbuilt concepts |
| `/work/[slug]` | Data-driven case-study shell; unknown slugs return not found |
| `/writing` | Typed article-list shell; no live data |
| `/lab` | Future experiment log |
| `/contact` | Contact shell without invented details or a form |

## Design system

`src/app/globals.css` owns semantic colors, font roles, fluid display sizes, spacing,
reading/content/wide containers, rules, radius, focus treatment, and hover timing.
Tailwind remains available via its existing PostCSS integration and token mapping.

- Dark teal canvas `#28524E`, paper `#F4EAD7`, ink `#201C19`, blue `#315CFF`,
  and secondary paper `#E8DCC6`.
- Orange `#DF6948` and olive `#7F8873` are reserved for non-text accents.
- Darker muted text and a separate blue text token maintain body/link contrast on paper.
- Instrument Serif: display; Manrope: body/interface; IBM Plex Mono: annotation.
  All are loaded with `next/font/google`, Latin subsets, and font-display swap.
- Accessible landmarks, skip link, current-page navigation, visible focus, wrapping
  mobile navigation, touch targets, and reduced-motion overrides are retained.

## Architecture

- `src/app/`: thin Server Component routes and shared document layout.
- `src/components/layout/`, `navigation/`: header, footer, and active navigation.
  Only navigation needs a Client Component, for the current pathname.
- `src/components/journal/`: cover, homepage sections, and capability presentation.
- `src/components/projects/`, `writing/`: typed data-driven presentation.
- `src/components/ui/`: section labels, page headers, editorial links, empty states.
- `src/data/`: supplied profile copy, capability domains, curated project collection.
- `src/types/`: unchanged provider-independent Article and Project models.
- `src/lib/substack.ts`: untouched integration boundary, still an uncalled stub.

The older Phase 1 comment in the Substack stub calls retrieval "Phase 2"; the
current roadmap deliberately defers that work to Phase 3. No page/component
fetches external content. The intended boundary remains Substack RSS  integration
layer  normalized Article[]  writing UI. Later integration will read
`SUBSTACK_FEED_URL` centrally, with parsing, caching, and failure handling there.

Deferred: approved real content and imagery, Substack integration, final homepage
composition, spread navigation, forms, and social links. A Vercel review preview
is not launch approval. A small typographic SVG monogram serves as the browser icon.
No fake previews, external image URLs, or speculative dependencies are included.
## Governing documents

Read the [working agreement](AGENTS.md), [project brief](docs/project-brief.md),
[implementation roadmap](docs/implementation.md), [architecture](docs/architecture.md),
[content and evidence](docs/content-and-evidence.md), [decisions](docs/decisions.md),
[checkpoints](docs/checkpoints.md), [visual reference](docs/visual-reference.md),
and [asset register](docs/asset-register.md) before changing the project.

