# Dapitan Heritage Guide

A multi-page Cultural Heritage, Tourism & Festival Guide for **Dapitan City, Zamboanga del Norte**, featuring the Rizal Exile Shrine and the Kinabayo Festival.

**Live site:** https://dapitan-heritage-guide.vercel.app
**Repository:** https://github.com/loraez-chafio/dapitan-heritage-guide

## Pages

| Route | Purpose |
|---|---|
| `/` | Home: hero, destination overview, featured highlights |
| `/landmarks` | Catalog of heritage sites, landmarks and natural attractions |
| `/festivals` | Annual festivals and events, plus visitor etiquette and travel tips |
| `/visit` | Practical visitor information and tourism inquiry form |

## Tech Stack

- [Astro](https://astro.build) for multi-page static routing
- [Tailwind CSS v4](https://tailwindcss.com) with design tokens defined in `@theme`
- [GSAP](https://gsap.com) with ScrollTrigger for motion
- Deployed on [Vercel](https://vercel.com)

## Features

- 4 core pages sharing one `BaseLayout`, `Header` and `Footer`
- Content stored in `src/data/` and rendered with `.map()` into reusable cards
- Persistent dark mode saved in `localStorage` (no flash on load)
- Parchment, ink black and heritage green/gold palette with light and dark tokens
- Multi-page-safe GSAP: home intro timeline, inner-page header reveal, scroll reveals, scrubbed progress bar
- `prefers-reduced-motion` respected through `gsap.matchMedia()`
- Semantic HTML, labelled form fields, and an accessible navigation with `aria-current`

## Project Structure

```
src/
├── components/
│   ├── ContactForm.astro
│   ├── FestivalCard.astro
│   ├── Footer.astro
│   ├── Header.astro
│   ├── LandmarkCard.astro
│   ├── PageHeader.astro
│   └── Section.astro
├── data/
│   ├── festivals.js
│   └── landmarks.js
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro
│   ├── landmarks.astro
│   ├── festivals.astro
│   └── visit.astro
├── scripts/
│   └── animations.js
└── styles/
    └── global.css
```

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:4321.

Build for production:

```bash
npm run build
npm run preview
```

## Notes

- The inquiry form on `/visit` is an accessible layout only; email sending is not enabled.
- Festival dates and visitor details should be confirmed with the Dapitan City Tourism Office.

## Author

Ralph Damiel Loraez