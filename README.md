# Right Track Vet Physio — 3D site

Remodel of https://righttrackvetphysio.co.uk with the same pages, content, colours and real photos.

Next.js 15 · Ant Design 5 · React Three Fiber · Tailwind 4 · TypeScript

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Pages
| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About Abigail |
| `/canine-services` | Canine Services |
| `/equine-services` | Equine Services |
| `/contact` | Contact |
| `/terms` | Terms & Conditions |
| `/privacy` | Privacy Policy |

## Where things live
- **All text/content:** `src/lib/content.ts` (one file; swap for a CMS later)
- **Brand colours / Ant Design theme:** `src/lib/theme.ts` + `src/app/globals.css`
- **Service pages:** both use `src/components/ServicePage.tsx` — add a new service by adding a data object in `content.ts` and a 6-line route file
- **Forms:** `src/components/EnquiryForm.tsx` (Ant Design Form/Input/Select/AutoComplete/Checkbox). Currently opens the visitor's email app (mailto). To send from the server, replace `submit` with a call to an API route (e.g. Resend).
- **3D:** `src/components/three/HeroScene.tsx` (WebGL, client-only, lazy-loaded, paused off-screen, lite mode on phones, respects reduced motion), `TiltCard.tsx` (mouse 3D tilt), `Reveal.tsx` (3D scroll-in)
- **Images:** `public/images` (WebP, resized from the live site's originals) · referral form: `public/docs/vet-referral-form.pdf`

## Styling note
Tailwind utilities are compiled as `!important` (`@import "tailwindcss" important`) so they always win over Ant Design's CSS-in-JS styles.

Deploy: import the repo on vercel.com — no config needed.
