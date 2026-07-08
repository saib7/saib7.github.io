# CLAUDE.md

Personal portfolio website for **Saib Ahmed** (AI Software Engineer / researcher). Static single-page site deployed as a GitHub Pages **user site** at https://saib7.github.io.

## Tech stack

- **Astro 5** — static output, no client framework
- **Tailwind CSS v4** via `@tailwindcss/vite` (no `tailwind.config.*`; theme tokens live in `src/styles/global.css` under `@theme`)
- **TypeScript** (strict, `astro/tsconfigs/strict`)
- Deployed via GitHub Actions (`withastro/action`) → GitHub Pages

## Commands

| Command           | Action                                        |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Dev server at http://localhost:4321           |
| `npm run build`   | Production build to `dist/` (run to verify)   |
| `npm run preview` | Serve the production build locally            |

## Structure & conventions

- **`src/data/profile.ts` is the single source of truth for all site content** (identity, experience, projects, education, skills, publications, socials). To update the CV content, edit this file only — components are pure presentation.
- `data/` at the repo root holds the original source materials (CV PDF, publication PDF, photo). Content in `profile.ts` was extracted from these; keep them for reference.
- One page: `src/pages/index.astro` composes section components from `src/components/` inside `src/layouts/BaseLayout.astro`.
- `Section.astro` is the shared section wrapper (heading + accent underline + `reveal` animation). New sections should use it.
- `Icon.astro` renders inline SVG icons by name — add new icon paths there rather than adding an icon dependency.
- **Dark mode**: class-based (`dark` on `<html>`), toggled in `Header.astro`, persisted to `localStorage`, initialized by an inline script in `BaseLayout.astro` head (before paint). Style everything with paired `dark:` variants.
- **Animations**: elements with class `reveal` fade/slide in via an IntersectionObserver in `BaseLayout.astro`; respects `prefers-reduced-motion`.
- Profile photo: `src/assets/profile.png` rendered through `astro:assets` `<Image>`. `public/og-image.png` is the social-preview copy.

## Deployment

- Pushing to `main` triggers `.github/workflows/deploy.yml` (build with `withastro/action`, deploy with `actions/deploy-pages`).
- Repo must be named `saib7.github.io`; GitHub Pages source must be set to **GitHub Actions** in repo settings.
- `astro.config.mjs` sets `site: "https://saib7.github.io"`. No `base` — user sites serve from the domain root. If this ever moves to a project repo, add `base: "/<repo-name>"` and prefix root-relative URLs (e.g. the favicon link in `BaseLayout.astro`) accordingly.

## Verification checklist

1. `npm run build` — must pass clean.
2. `npm run preview` — check hero photo, all 7 nav sections, dark-mode toggle, mobile menu (narrow viewport).
3. External links to verify against `src/data/profile.ts`: GitHub, LinkedIn, ORCID, Google Scholar, paper DOI (`10.2196/82545`), `mailto:`/`tel:`.
