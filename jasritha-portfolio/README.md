# Jasritha Akuri — Portfolio

An interactive personal portfolio with two complete looks, dark and light, switched by pulling a hanging cord in the top-right corner.

Built with React, TypeScript, Vite, Tailwind CSS, GSAP, Framer Motion and Lenis.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Build and deploy

```bash
npm run build
```

The finished site is written to `dist/`. On **Vercel**: import the GitHub repository, keep the detected Vite settings (build command `npm run build`, output directory `dist`) and deploy. No server code is needed.

## Edit the content

Every fact on the site lives in **`src/data/portfolio.ts`**: name, links, roles, stats, skills, projects, experience and recognition. Change it there and the whole site follows. Optional fields (a project's `github`, `year`, `metrics`, or the `certifications` list) simply hide their UI when left empty.

| What | Where |
|---|---|
| Hero portrait (transparent cut-out) | `public/assets/hero-portrait.webp` (820 × 940, transparent background) |
| SAHAJ build photos | `public/assets/sahaj/` |
| Theme colours (dark and light) | top of `src/index.css` |
| Walking hero video (optional) | Add `hero-walk.webm` (VP9 with alpha), `hero-walk.mov` (HEVC with alpha, for Safari), `hero-walk-start.webp` and `hero-walk-end.webp` (first and last frame, transparent) to `public/assets/`, all 620 × 906, then set `heroVideo: true` in `src/data/portfolio.ts` |
| Résumé PDF (download buttons) | `public/assets/Jasritha_Akuri_Resume.pdf` |
| Giant hero name | `NAME` in `src/components/Hero.tsx` |

## How the site is put together

| File | What it does |
|---|---|
| `src/components/PullCord.tsx` | The pull cord that switches dark / light mode |
| `src/lib/theme.ts` | Theme switching, saved between visits, with the circular reveal |
| `src/components/Hero.tsx`, `HeroPortrait.tsx` | Hero with the giant name and the portrait |
| `src/components/Expertise.tsx`, `fx/TechOrbit.tsx` | Skills, with the portrait that swings as you scroll inside three skill orbits |
| `src/components/Projects.tsx`, `ProjectVisual.tsx` | Project cards and case-study overlays |
| `src/components/Experience.tsx` | Timeline and recognition (certifications appear once you add some) |
| `src/components/Contact.tsx` | Contact links and footer |

## Notes

- Visitors who have "reduce motion" turned on get no auto-animation; the cord still works.
- The three Streamlit apps sleep when idle, so the first open can take about 30 seconds.
- See `ADAPTATION_NOTES.md` for the design-credit constraint and the rules used to resolve conflicting information.
