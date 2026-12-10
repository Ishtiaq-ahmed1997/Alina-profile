# Alina F. — Portfolio

Static site built with **Astro** (pre-rendered HTML, built-in AVIF/WebP image optimisation) + **GSAP** (ScrollTrigger, SplitText, Flip) + **Lenis** smooth scroll.

## Commands
```
npm install
npm run dev       # local dev at http://localhost:4321
npm run build     # outputs static site to dist/
npm run preview   # serve the built site
```

## Edit content
- Projects (names, descriptions, platform, live links): `src/data/projects.ts`
- Project screenshots: `src/assets/work/<name>.jpg` (cover) and `<name>-2.jpg` (inner page)
- Services, integrations, reviews, hero text: `src/pages/index.astro`
- Colours / fonts / layout: `src/styles/global.css`
- Animations: `src/scripts/app.ts`

## Before deploying
Change `site` in `astro.config.mjs` and the Sitemap line in `public/robots.txt` to the real domain.
Deploy the `dist/` folder to Netlify, Vercel or any static host.
