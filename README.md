# Personal Portfolio Website

A fast, host-agnostic personal portfolio built with **Astro**, **TypeScript**, and **Tailwind CSS**—tailored for **AI / ML Engineering (Computer Vision & Tool-Use Agents)**.

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Generate static production build in dist/
npm run preview  # Preview the production build locally
```

## Replacing Placeholder Content (After Sharing Your Resume)

1. **Profile, Experience, Skills, Education & Links**
   - Edit a single file: [`src/data/profile.ts`](src/data/profile.ts)
2. **Portrait Photo**
   - Drop your photo at `public/images/profile.jpg` (recommended `5:6` aspect ratio, e.g. `1000×1200px`, compressed).
   - Update `hero.avatar` in `src/data/profile.ts` to `'/images/profile.jpg'`.
3. **Downloadable Resume PDF**
   - Drop your PDF at `public/resume.pdf`.
   - Update `hero.resumeFileName` in `src/data/profile.ts`.
4. **Live Domain & SEO**
   - Update `site` in `astro.config.mjs`.
   - Update `seo.siteUrl` in `src/data/profile.ts`.
   - Update `Sitemap:` URL in `public/robots.txt`.
   - (Optional) Replace `public/images/og-image.jpg` (`1200×630px` social preview image).

## Activating the Projects / Case Studies Section

The Projects section and `/projects/[slug]` case study routes are pre-scaffolded and **hidden by default**:

1. Add Markdown files inside `src/content/projects/` (use `example-cv-agent.md` as a template) and set `draft: false`.
2. Flip `features.showProjects` to `true` in `src/data/profile.ts`.
3. Run `npm run build`.

## Analytics Hook

Set `analytics` in `src/data/profile.ts` once you select a host (`'none'`, `'plausible'`, `'umami'`, or `'cloudflare'`). No tracking scripts are loaded by default.

## Deployment (GitHub Pages)

This repository is pre-configured for **GitHub Pages** at `https://slskrishna.github.io` via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Create a public GitHub repository named **`slskrishna.github.io`** (no README/license).
2. Push this folder to `main`:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial portfolio site"
   git remote add origin https://github.com/slskrishna/slskrishna.github.io.git
   git push -u origin main
   ```
3. In the repo on GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Every push to `main` automatically builds and publishes the site to `https://slskrishna.github.io`.

> If you later use a different repo name instead of `slskrishna.github.io`, add `base: '/<repo-name>'` in `astro.config.mjs` and update `site`, `seo.siteUrl`, and `public/robots.txt`.
