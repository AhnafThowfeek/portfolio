# Ahnaf Thowfeek — Portfolio

A clean, responsive Next.js (App Router) portfolio featuring real project
screenshots, an Automation (n8n) section, light/dark themes with a unified
teal accent, and reduced-motion-aware animations.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- `next/font/google` (Plus Jakarta Sans & JetBrains Mono)
- Framer Motion (`MotionConfig reducedMotion="user"`)
- next-themes (dark / light mode, persisted)
- lucide-react (icons)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Assets

- Portrait photo: `public/images/profile.png`
- Downloadable CV: `public/Ahnaf_Thowfeek_CV.pdf`
- Project screenshots (stored locally, no agency contact posters): `public/projects/`
  - `buyora-home.png` & `buyora-admin.png` (Buyora.lk Storefront / Admin toggle)
  - `ramayana-home.png` (Jay Ramayana Heritage Lanka)
  - `minimall-home.png` (The MiniMall)
  - `dynamic-ace-home.png` (Dynamic Ace Lanka)
  - `nilaveli-home.png` (Nilaveli Islands)
- Projects without screenshots use custom SVG/CSS placeholders.

## Editing content

- Structured data for projects, n8n automation workflows, skills, experience,
  education, and certifications lives in `src/lib/data.ts`.
- Hero intro, about summary/stats, and contact links live in their components
  under `src/components/`.

## Deploy

Push to GitHub and import the repo in [Vercel](https://vercel.com/new), or run
`npx vercel`.
