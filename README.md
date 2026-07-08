# Saib Ahmed — Portfolio

Personal portfolio website for **Saib Ahmed**, AI Software Engineer at BJIT Group and researcher in clinical NLP / LLMs. Features experience, projects, education, skills, and peer-reviewed publications (including [JMIR Medical Informatics 2026;14:e82545](https://doi.org/10.2196/82545)).

**Live site:** https://saib7.github.io

## Tech stack

- [Astro 5](https://astro.build) — fast, zero-JS-by-default static site generator
- [Tailwind CSS v4](https://tailwindcss.com) — utility-first styling via the `@tailwindcss/vite` plugin
- TypeScript (strict mode)
- GitHub Actions + GitHub Pages for CI/CD

## Screenshots

<!-- TODO: add screenshots -->

| Light | Dark |
| ----- | ---- |
| _coming soon_ | _coming soon_ |

## Getting started

Requires **Node.js 18.17+** (20+ recommended) and npm.

```bash
git clone https://github.com/saib7/saib7.github.io.git
cd saib7.github.io
npm install
npm run dev        # dev server at http://localhost:4321
```

### All commands

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start local dev server with hot reload      |
| `npm run build`   | Build the production site to `./dist/`      |
| `npm run preview` | Preview the production build locally        |

## Editing content

All site content (bio, experience, projects, education, skills, publications, social links) lives in a single typed file: [`src/data/profile.ts`](src/data/profile.ts). Edit it and every section updates — components under `src/components/` are presentation-only.

The original source materials (CV, publication PDF, photo) are kept in [`data/`](data/).

## Deployment (GitHub Pages)

The site deploys automatically via GitHub Actions:

1. Create a GitHub repository named **`saib7.github.io`** (a user site must match `<username>.github.io`).
2. Push this project to its `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/saib7/saib7.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Every push to `main` now runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site with Astro and publishes it to https://saib7.github.io (usually live within a minute or two).

## Project structure

```
├── .github/workflows/deploy.yml   # CI: build + deploy to GitHub Pages
├── data/                          # source materials (CV, paper, photo)
├── public/                        # static files served as-is (favicon, og-image)
├── src/
│   ├── assets/                    # optimized images (profile photo)
│   ├── components/                # section components (Hero, Experience, …)
│   ├── data/profile.ts            # ★ all site content — edit here
│   ├── layouts/BaseLayout.astro   # <head>, theme init, scroll animations
│   ├── pages/index.astro          # the single page
│   └── styles/global.css          # Tailwind + theme tokens
└── astro.config.mjs               # site URL, Tailwind plugin
```

## License

Content (text, images, CV, publications) © Saib Ahmed. Code is free to reuse.
