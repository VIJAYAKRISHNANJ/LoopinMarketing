# LoopIn Marketing website

The corporate website for LoopIn Marketing (loopinmarketing.com), built to the
**FRD v1.1** and the **15-phase build plan**.

- **Website:** Next.js 16 (App Router, React 19, TypeScript), server-rendered and cached.
- **Styling:** Tailwind CSS 4, with all design tokens in `styles/globals.css`.
- **Blog CMS:** headless WordPress on cms.loopinmarketing.com (from Phase 8).
- **Hosting:** Hostinger Node.js web app.

## Build status

| Phase                                   | Status                                     |
| --------------------------------------- | ------------------------------------------ |
| 1. Hosting, domain and accounts         | In progress (project team, in Hostinger)   |
| 2. Next.js foundation and design system | Done; staging deploy pending (Hostinger)   |
| 3. Global layout and shared components  | Done; staging and real-phone check pending |
| 4–15                                    | Not started                                |

## Requirements

- Node.js 20.9 or newer (22 LTS recommended)
- npm 10 or newer

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000. The design system page is at http://localhost:3000/style-guide.

## Scripts

| Command                | What it does                                                         |
| ---------------------- | -------------------------------------------------------------------- |
| `npm run dev`          | Development server with hot reload                                   |
| `npm run build`        | Production build (must pass before every merge)                      |
| `npm start`            | Serves the production build                                          |
| `npm run lint`         | ESLint (must pass before every merge)                                |
| `npm run typecheck`    | TypeScript check                                                     |
| `npm run format`       | Formats every file with Prettier                                     |
| `npm run format:check` | Checks formatting without changing files                             |
| `npm run brand:assets` | Rebuilds the favicon set and social image from `brand/logo-mark.svg` |

## Folder structure

```text
app/          Routes (pages), layouts, metadata files (favicon, social image, manifest)
components/   Reusable UI: Logo, layout (header, menu, footer), ui (Button, Section,
              Container, CtaBand, Card, Breadcrumbs, Skeleton, ErrorMessage,
              PlaceholderImage) and the icon set (components/icons)
lib/          Site settings and helper code (later: the WordPress data layer)
data/         Site content: services list, navigation, contact details
proxy.ts      Returns a real 404 status for unknown service URLs
styles/       globals.css: design tokens and base styles
brand/        Source logo files used to generate icons
scripts/      One-off developer scripts
public/       Static files served as-is (icons)
```

## Design system

- **Tokens:** copied exactly from the approved Stitch screens (same names and values) into
  `styles/globals.css`. Tailwind turns each into a class, so classes from the Stitch HTML
  work unchanged, for example `bg-surface`, `text-on-surface-muted`, `text-label-lg`,
  `px-gutter-lg`, `py-section-lg` or `rounded`. Don't hard-code colours or sizes in components.
- **Colours:** obsidian `#050505` background, charcoal `#151515` sections, gold `#F5C518`
  accent (gold-soft `#FFE08B` on hover), muted text `#A5A5A5`, borders `#313030`.
- **Fonts:** Mulish (headings), Instrument Sans (body and labels), Cormorant (serif accents).
  `next/font` downloads them at build time and serves them from our own domain with
  `font-display: swap`.
- **Icons:** Lucide only, as inline SVG (it replaces the Material Symbols icon font used in
  the Stitch HTML). Import icons from `@/components/icons`.
- **Style guide:** `/style-guide` shows every colour (with its contrast ratio), the full type
  scale, buttons, icons, spacing and radius. It isn't linked from the menu and is never indexed.

### Intentional differences from the Stitch HTML

- **Logo:** Stitch shows a two-circle placeholder mark. The site uses the client's real
  infinity logo instead.
- **Button height:** the small Stitch button is 36px tall. It's raised to 44px minimum so it
  meets the FRD's tap-target rule (NFR-02).
- **Our Work:** the Stitch navigation includes Our Work, which the FRD removes from scope.

### Logo files (temporary)

`brand/logo-mark.png` and `brand/logo-full.png` were cut from a screenshot of the live site,
so they're small (240px wide). To replace them with the original logo:

1. Put the original files in `brand/` with the same names (transparent PNG at 1024px or wider).
2. Run `npm run brand:assets` to rebuild the favicons, header logo and social image.
3. Commit the changes.

## Environment variables

All variables are listed with comments in [`.env.example`](.env.example). Real values are never
committed: use `.env.local` on your machine and Hostinger's environment variable settings for
staging and production (DEP-02).

| Variable                                                                                | Used from | Browser-visible |
| --------------------------------------------------------------------------------------- | --------- | --------------- |
| `NEXT_PUBLIC_SITE_ENV`                                                                  | Phase 2   | Yes             |
| `NEXT_PUBLIC_SITE_URL`                                                                  | Phase 2   | Yes             |
| `WORDPRESS_API_URL`                                                                     | Phase 9   | No              |
| `WORDPRESS_APP_USER`, `WORDPRESS_APP_PASSWORD`                                          | Phase 13  | No              |
| `REVALIDATE_SECRET`, `PREVIEW_SECRET`                                                   | Phase 12  | No              |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`, `ENQUIRY_TO_EMAIL` | Phase 13  | No              |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`                                                        | Phase 13  | Yes             |
| `TURNSTILE_SECRET_KEY`                                                                  | Phase 13  | No              |
| `NEXT_PUBLIC_GTM_ID`                                                                    | Phase 14  | Yes             |

Any environment other than `NEXT_PUBLIC_SITE_ENV=production` sends `noindex` on every page.

## Deployment (Hostinger)

### Branches

- Each phase is built on its own branch (for example `phase-02-foundation`) and merged into
  `main` when its test gate passes.
- `main` deploys automatically to **staging** (staging.loopinmarketing.com).
- **Production** (loopinmarketing.com) is deployed only after the client approves staging
  (DEP-01). Proposed setup: the production app tracks a `production` branch, and a release
  is `main` merged into `production`. Rolling back means redeploying the previous commit (DEP-03).

### Set up the staging app in hPanel

1. **Websites → Add website → Node.js app**, and choose to import from GitHub.
2. Connect GitHub and select this repository and the `main` branch.
3. Use these settings:
   - Node.js version: 22.x
   - Install command: `npm install`
   - Build command: `npm run build`
   - Start command: `npm start`
4. Add the environment variables:
   - `NEXT_PUBLIC_SITE_ENV=staging`
   - `NEXT_PUBLIC_SITE_URL=https://staging.loopinmarketing.com`
5. Attach the domain `staging.loopinmarketing.com` and make sure SSL is active.
6. Turn on automatic deployment on push, if it isn't on by default.

Hostinger's screens change over time; if a label differs, look for the matching setting.

## Quality checks before merging a phase

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
```

Also search the repository for secrets before every merge. Nothing in `git grep -i -E "password|secret|api[_-]?key"`
should be a real value.
