# Laith Khlaf Portfolio

Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion (installed, available for extra motion) · React Three Fiber.

## Run locally
1. Install Node.js 20 LTS from https://nodejs.org
2. In this folder: `npm install`
3. `npm run dev` then open http://localhost:3000
4. Before deploying: `npm run build` (must finish without errors)

## Edit content
All text lives in `data/profile.ts`. Replace `public/laith-cutout.png` or `public/Laith_Khlaf_CV.pdf` to update them.

## Contact form
Works with `mailto:` out of the box. To send real email, create a Resend account, copy `.env.example` to `.env.local`, and add `RESEND_API_KEY`. On the host, add the same variables in the project's environment settings.

## Hero (Phase 3)
`components/hero/` holds the Midnight Observatory hero:
- `Hero.tsx` composes the section; `hero.module.css` is its styling.
- `HeroStaticLayers.tsx` and `HeroPanels.tsx` draw the composition with DOM/SVG. It is the first paint, the fallback without WebGL, and the reduced-motion version.
- `HeroScene.tsx` is the React Three Fiber scene (loaded lazily). The portrait is a 2D cutout placed on layers at different depths; it is not a 3D model.
- `lib/hero-geometry.ts` and `lib/parallax.ts` are the shared geometry and motion maths (unit tested).
- Avatar images: `public/avatars/` (WebP, with 700 px and 1402 px variants).

### Project visuals
The project images are illustrative mockups, labelled as such. Replace `ProjectMockup` with real screenshots when available.
