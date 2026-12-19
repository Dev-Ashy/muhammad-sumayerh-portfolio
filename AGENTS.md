# Agent handoff

## Project goal

Maintain a polished one-page photographer/filmmaker portfolio with a dark, cinematic Liquid Glass aesthetic. The visual reference is a centered frosted navigation dock over a film-like hero, high-contrast type, ambient indigo/cyan lighting, and an asymmetric editorial/bento gallery. Preserve the current layout and interactions unless the user asks for a redesign.

## Architecture

- Framework: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 3.
- `src/app/layout.tsx`: document metadata and global CSS imports.
- `src/app/page.tsx`: page sections, navigation, gallery, showreel, about, and contact.
- `src/app/globals.css`: design tokens, glass effects, layout, responsive rules, and accessibility states.
- `src/components/site-experience.tsx`: the client-only animation/interaction boundary.
- `src/data/media.ts`: all stock image/video URLs and selected-work image/card metadata.
- `next.config.ts`: external image host allowlist.

The old root `index.html`, `script.js`, and `styles.css` were removed during conversion. Do not recreate or edit a parallel static site; keep the App Router as the application entry point.

## Important implementation rules

1. Keep **every image and video URL** in `src/data/media.ts`; do not hardcode media URLs in JSX or CSS. Update image alt text when changing assets and update `next.config.ts` if a new Next Image host is introduced.
2. The current Unsplash/Pexels media is temporary stock used to make the layout real during review. It is not client-owned work. Confirm licensing/hosting or replace with approved assets before production.
3. Keep all browser-only motion in `"use client"` components. Use `useGSAP()` with a scope so GSAP animations and ScrollTriggers revert on unmount. Do not add a competing raw `useEffect` animation loop.
4. Lenis is advanced by the GSAP ticker and forwards scroll updates to ScrollTrigger. If changing this lifecycle, keep listener/ticker cleanup paired with setup.
5. Reduced-motion users should not receive Lenis, GSAP motion, or the autoplaying ambient video. The custom cursor is desktop/fine-pointer only; touch users get the bottom navigation and native pointer behavior.
6. Preserve keyboard focus visibility, semantic headings/sections, descriptive image alt text, and readable contrast. Do not hide core content behind animation.
7. Keep mobile glass blur lighter than desktop and keep the single-column gallery and bottom pill navigation at the existing mobile breakpoint.
8. Use the existing design tokens and CSS patterns before introducing another styling or animation abstraction.
9. Keep Next.js on a currently patched stable release. Check official Next.js advisories before changing its version; do not downgrade to the initial 15.5.4/15.5.7 pins.

## Validation and handoff

From the project root:

```bash
npm install
npm run typecheck
npm run build
```

Use `npm run dev` for local visual checks. Do not report a successful typecheck/build unless those commands complete successfully. The initial dependency downloads encountered network resets, but a later install completed. If `node_modules` or `package-lock.json` is missing, rerun `npm install`.

## Content still needing owner input

- Replace all stock media with Muhammad’s approved work.
- Replace the About copy and the “Contact details coming soon” message with owner-approved text and a real contact destination.
- Confirm final project names, descriptions, dates, and image credits before launch.
