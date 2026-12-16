# Right Track Vet Physio — 3D site

Next.js 15 · React Three Fiber · Ant Design 5 · Tailwind 4 · TypeScript

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

- Content: `src/lib/content.ts` (single source; CMS-ready)
- Brand tokens: `src/lib/theme.ts` (Ant Design) + `src/app/globals.css` (Tailwind)
- 3D: `src/components/three/HeroScene.tsx` — client-only, lazy-loaded, paused off-screen, adaptive DPR, lite mode on mobile, respects reduced motion
- Images: `public/images` (optimised WebP, ~1.6 MB total)
- Contact form currently opens the visitor's email app (mailto). Swap for an API route + Resend when ready.

Deploy: import this repo on vercel.com — no config needed.
