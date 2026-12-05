# Laith Khlaf Portfolio

Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion (installed, available for extra motion) · React Three Fiber.

## Run locally
1. Install Node.js 22 from https://nodejs.org
2. In this folder: `npm install`
3. `npm run dev` then open http://localhost:3000
4. Before deploying: `npm run build` (must finish without errors)

## Deploy to Cloudflare Workers
This project uses OpenNext Cloudflare `1.15.1`, which supports the pinned Next.js `14.2.35`.

In Workers Builds, set:
- Build command: `npm run cf:build`
- Deploy command: `npm run cf:deploy`
- Build variable: `NODE_VERSION=22.23.4`

Set `RESEND_API_KEY` as a Worker runtime secret, and set `CONTACT_TO_EMAIL` and
`CONTACT_FROM_EMAIL` as Worker runtime variables if enabling email delivery.
`NEXT_PUBLIC_SITE_URL` is optional; if used, set it to the deployed site URL in
Workers Builds so it is available during the Next.js build.

To deploy manually, run `npm run cf:build` followed by `npm run cf:deploy`.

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
