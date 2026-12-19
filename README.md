# Muhammad Sumayerh Portfolio

A one-page portfolio for a photographer and filmmaker. The current build is a Next.js App Router application with TypeScript, Tailwind CSS, GSAP/ScrollTrigger, Lenis, and Lucide icons.

## Project structure

```text
.
├── AGENTS.md
├── README.md
├── .gitignore
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── site-experience.tsx
│   └── data/
│       └── media.ts
├── next.config.ts
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

- `src/app/page.tsx` contains the page content and small server-rendered sections.
- `src/app/globals.css` contains the Liquid Glass design system, responsive layout, and reduced-motion/touch styles. Tailwind is configured and loaded; the bespoke glass surfaces and layout use CSS classes here.
- `src/components/site-experience.tsx` is the client boundary for Lenis, GSAP, ScrollTrigger, pointer effects, and cursor behavior.
- `src/data/media.ts` is the single source of all portfolio image/video URLs and the selected-work card metadata.
- `next.config.ts` allows Next Image to use Unsplash URLs.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck
npm run build
npm start
```

## Media and content

All image and video URLs belong in `src/data/media.ts`. When replacing an image, update its `alt` text too. Keep remote image hosts in `next.config.ts` if using Next Image’s optimized loader.

The current Unsplash and Pexels assets are for layout review, not Muhammad’s portfolio work. Verify usage rights and hosting terms, then replace them with approved, preferably locally hosted client media before launch. The About text and contact details also need Muhammad’s final copy.

## Handoff status

The original static HTML/CSS/JavaScript entry files have been replaced by the App Router implementation. The first dependency downloads were interrupted by registry resets; a later install completed. Run `npm install`, `npm run typecheck`, and `npm run build` before considering the conversion verified.
