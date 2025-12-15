# Nandini Goyal — Data Scientist Portfolio

A modern, dark-mode portfolio for **Nandini Goyal** — Data Scientist and founder of **Cerebramha**, building intelligence at the intersection of biological signals and machine learning. The site showcases her work in cognitive health analytics, scalable data systems, and data storytelling.

- **Experience:** Founder & Data Scientist at Cerebramha (cognitive health analytics with MRI + clinical signals)
- **Projects:** Competitor Analytics, Dubai Real Estate Insights, Stock Prediction & Scale
- **Skills:** Applied ML (Python, PyTorch, XGBoost), Data/Cloud (SQL, MongoDB, AWS/GCP basics), Visualization (Tableau, Power BI), Product thinking
- **Profile:** https://github.com/nandini-goyal1999
- **Repo:** https://github.com/tushaarrr/nandiniportfolio.git

## Tech stack
- React 19 + Vite
- TypeScript
- Framer Motion + Lucide React for motion and icons
- Utility-first styling with semantic class names

## Getting started
Prerequisite: Node.js (LTS recommended).

```bash
npm install
npm run dev
```

Then open the printed local URL (defaults to `http://localhost:5173`).

## Project structure
- `App.tsx` — page layout, hero, experience, projects, skills, and contact sections.
- `components/` — reusable UI (background, motion primitives, navbar, cards).
- `types.ts` / `metadata.json` — app metadata.

## Customizing for Nandini
- Update experience and project content in `App.tsx` cards.
- Adjust contact links in the contact/footer section.
- Swap background or accent colors in `components/Background.tsx` and card class names.

## Deployment
Build for production with:
```bash
npm run build
```
Serve the generated `dist/` folder with any static host (Vercel, Netlify, GitHub Pages, etc.).
