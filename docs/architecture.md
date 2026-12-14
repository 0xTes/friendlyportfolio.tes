# Architecture: observed and planned

Inspected 2026-12-10. Paths are relative to the repository root.
[Roadmap](implementation.md) · [Checkpoint](checkpoints.md)

## Installed stack

Versions were read from installed package manifests and matched to the lockfile;
this is not a fresh runtime/build check.

| Package | Installed / locked |
| --- | --- |
| Next.js | 16.3.4 |
| React / React DOM | 19.2.8 / 19.2.8 |
| TypeScript | 5.9.3 |
| Tailwind CSS / Tailwind PostCSS | 4.3.3 / 4.3.3 |
| ESLint / Next ESLint configuration | 9.39.5 / 16.3.4 |
| React Compiler plugin | 1.0.0 |

npm and its existing lockfile are retained. App Router lives in `src/app`;
`@/*` maps to `src/*`. TypeScript strict mode is enabled; `allowJs` remains in
the existing configuration and does not authorize a language migration.
`next.config.ts` enables React Compiler. Scripts are `dev` (`next dev`),
`build` (`next build`), `start` (`next start`), and `lint` (`eslint`).
The existing workflow uses Turbopack. No dependency or configuration change is proposed here.

## Routes and component boundaries

| Path | Existing responsibility |
| --- | --- |
| `/` | JournalCover and JournalSections; featured projects filtered from curated data |
| `/about` | Editorial approach and capability list; draft copy, not verified biography |
| `/work` | ProjectList with deliberate empty state |
| `/work/[slug]` | Awaits typed route params; data lookup; metadata; `notFound()` for unknown slugs |
| `/writing` | ArticleList receiving an empty array; no integration call |
| `/lab` | Empty experiment-log shell |
| `/contact` | Optional email link from profile; absent email currently yields a notice |
| `/icon.svg` | Existing 64 × 64 typographic browser icon |

Routes and presentation components are Server Components by default.
Only `src/components/navigation/site-navigation.tsx` declares `"use client"`;
it uses the pathname for active links, including project detail paths.
The root layout owns metadata, English document language, fonts, header, skip link,
main landmark, and footer. There are no custom API routes, server actions, contact
backend, authentication, database, or live feed implementation in the inspected source.

## Presentation and tokens

- `src/components/layout/`: SiteHeader and SiteFooter.
- `src/components/navigation/`: SiteNavigation.
- `src/components/journal/`: JournalCover, JournalSections, CapabilityList.
- `src/components/projects/`: ProjectList and ProjectDetails.
- `src/components/writing/`: ArticleList, including its empty state and date presentation.
- `src/components/ui/`: SectionLabel, PageHeader, EditorialLink, EmptyState.

`src/app/globals.css` owns semantic colors, font roles, fluid title sizes, spacing,
42/68/90rem reading/content/wide widths, borders, small radius, hover timing, focus,
selection, and responsive rules. Existing breakpoints include 600, 900, and 1440px,
with a reduced-motion override. Fonts are Instrument Serif, Manrope, and IBM Plex
Mono through `next/font/google`. Paper, ink, blue, orange, and olive define the
current treatment. These are observed implementation choices, not a final
reference-reconciliation decision. Keep the token/component structure intact.

## Content ownership

`src/data/profile.ts` owns identity, existing role labels, descriptions, edition,
and optional email. It has not yet adopted the newly approved role titles.
`src/data/capabilities.ts` holds four broad capability groups.
`src/data/projects.ts` exports the empty delivered `Project[]`, a separate typed
planned-project collection, and `getProjectBySlug` for case-study records.

`Project` supports slug, title, summary, numeric year, status, roles, technologies,
featured flag, and optional external/repository/image URLs. The detail shell does
not yet model a full narrative, evidence ledger, or measurement history.

`Article` is provider-independent: id, title, slug, URL, excerpt, ISO publication
timestamp, optional author/image, and categories. Provider field names do not
belong in this type. No article data is currently populated.

## Substack boundary

**Implemented:** `src/lib/substack.ts` exports
`getSubstackArticles(): Promise<Article[]>`, returns `[]`, and documents its stub
status. No UI invokes it and no source fetch is present. The comment's older phase
number is stale; [implementation](implementation.md) places live retrieval in Phase 3.
No server-only import guard is currently installed.

**Planned:** configured publication feed → server-side retrieval and parsing in
`src/lib/substack.ts` → validation/normalization into Article[] → writing presentation.
Pages may call the application function after Phase 3; they must not parse RSS or
know provider field names. Homepage consumption is a later composition decision.

## Configuration and failure rules: planned unless stated

- Keep the feed URL central as `SUBSTACK_FEED_URL`; it is not supplied or read yet.
  Add environment documentation only when implementing it. Current `.gitignore`
  ignores environment files; explicitly allow a sanitized example if one is added.
- Keep private credentials server-side and outside version control and public
  metadata. A public feed URL is configuration, not a credential.
- Decide bounded fetch timeouts, cache/revalidation policy, malformed-data handling,
  safe URLs, and empty-versus-unavailable behavior in Phase 3. None exists today.
- Render normalized text safely; do not pass untrusted feed HTML straight into UI.
  Publication failure must not crash unrelated routes. Record failure tests.
- Add infrastructure or dependencies only for a demonstrated requirement in the
  authorized phase. Preserve direct project URLs and accessible navigation when
  later adding the reference-inspired spread interface.
