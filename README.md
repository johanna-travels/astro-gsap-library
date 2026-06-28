# astro-gsap-library

Astro + GSAP component library. Not wired to the React library.

## Library (copy these into your site)

```
components/
  ServicesSection.astro
  ServicesSection.warnings.txt
scripts/gsap/
  scroll-smoother.ts
tests/
  services-section.spec.ts
```

## Sandbox

`src/` is a minimal Astro app to preview and test components. Not part of the library bundle.

## GitHub Pages

Repo: `johanna-travels/astro-gsap-library`  
Live sandbox: `https://johanna-travels.github.io/astro-gsap-library/`

1. Push to `main`
2. GitHub → **Settings → Pages → Build and deployment → Source: GitHub Actions**
3. `deploy.yml` runs on every push to `main`
4. `e2e.yml` runs tests on push + PR

If you rename the repo, update `base` in `astro.config.mjs` and `basePath` in `playwright.config.ts`.

## Commands

```bash
npm install
npm run dev          # preview sandbox → http://127.0.0.1:4321/
npm run test:services   # run before shipping / copying
```

## Stack

- Astro 7
- GSAP 3.15 (ScrollSmoother + ScrollTrigger)
