# PromptCut Studio

Free creator tools for AI video makers, YouTube Shorts creators, and storytellers.
Generate hooks, scripts, prompts, titles, hashtags, and thumbnail ideas — no paid AI API required.

**Phase 1** = the foundation (UI shell, routing, design system, copy buttons).
**Phase 2** = the template-based generator engine.
**Phase 3** = publish-ready content + SEO (21 routes, 6 packs, 5 guides, contact page).
**Phase 4** = launch readiness (Cloudflare Pages origin, OG image, sitemap lastmod).

## Stack

- Vite (multi-page build)
- Vanilla JavaScript (no framework, no React)
- No backend, no DB, no auth, no paid services
- Static deploy target: **Cloudflare Pages** at `https://promptcut-studio.pages.dev`

## Phase 4 — Launch Checklist

- [x] `npm install` — installs Vite 5 only
- [x] `npm run build` — produces `dist/`
- [x] Cloudflare Pages build command: **`npm run build`**
- [x] Cloudflare Pages output directory: **`dist`**
- [x] No environment variables required
- [x] Live URL: **`https://promptcut-studio.pages.dev`**
- [x] Canonical / OG / Twitter URLs use the Cloudflare Pages origin
- [x] `og-image.png` and `og-image.svg` (1200×630) ship in `public/`
- [x] `sitemap.xml` includes `<lastmod>` for every route
- [ ] **After deployment:** submit `https://promptcut-studio.pages.dev/sitemap.xml` to Google Search Console (and Bing Webmaster Tools if desired)

### Cloudflare Pages — first-time setup

1. Push this repo to GitHub.
2. Cloudflare dashboard → **Pages** → **Create application** → **Connect to Git**.
3. Pick the repo.
4. Build settings:
   - **Framework preset:** None (or Vite if listed)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variables:** none
5. Click **Save and Deploy**. The first deploy takes ~1 minute.
6. Cloudflare assigns the URL `https://promptcut-studio.pages.dev`. Use that as the canonical origin (already configured).
7. (Optional) Add a custom domain under **Custom domains**.

### After deployment

- Verify all 21 routes return 200.
- Submit the sitemap to Google Search Console:
  `https://promptcut-studio.pages.dev/sitemap.xml`
- Open Graph preview: paste any URL into [https://www.opengraph.xyz/](https://www.opengraph.xyz/) to verify the OG image renders.
- Twitter card preview: paste any URL into [https://cards-dev.twitter.com/validator](https://cards-dev.twitter.com/validator).

## Run locally

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the built dist/ locally
```

## Routes (21 total)

**Homepage & static pages**
- `/` — homepage with Studio Generator, Why-use cards, popular workflows
- `/about/`, `/privacy/`, `/contact/`

**Tools**
- `/tools/video-prompt.html`
- `/tools/shorts-script.html`
- `/tools/viral-hook.html`
- `/tools/thumbnail-prompt.html`

**Prompt packs** (`/packs/` catalog + 6 individual pages)
- `horror-ai-video-prompts`, `history-shorts-prompts`, `mystery-story-prompts`,
  `space-documentary-prompts`, `ancient-creatures-prompts`, `cinematic-trailer-prompts`

**Guides** (`/guides/` catalog + 5 individual pages)
- `how-to-write-ai-video-prompts`, `how-to-make-youtube-shorts-with-ai`,
  `how-to-write-viral-hooks`, `how-to-create-thumbnail-prompts`,
  `best-ai-video-prompt-structure`

## File layout

```
.
├── index.html                  # homepage
├── tools/                      # 4 generator entry points
├── packs/                      # pack catalog + 6 individual pack pages
├── guides/                     # guide catalog + 5 individual guide pages
├── about/, privacy/, contact/ # static pages
├── public/                     # favicon.svg, og-image.svg, og-image.png, robots.txt, sitemap.xml
└── src/
    ├── main.js                 # homepage entry
    ├── style.css               # design system + global styles
    ├── components/             # reusable UI
    ├── pages/                  # page-level renderers
    ├── tools/                  # per-tool entry modules
    ├── pack-entries/           # 6 pack entry modules
    ├── guide-entries/          # 5 guide entry modules
    ├── data/                   # catalog data
    ├── engine/                 # template-based generator
    └── utils/                  # dom helpers, seo helper
```

## Contact

- Email: `studiocelestax@gmail.com` (launch contact)
- Live URL: `https://promptcut-studio.pages.dev`

## Known limitations

- Variation is probabilistic — repeated clicks can occasionally repeat a hook template (≈20 templates).
- Hashtag cap is 10 per generation.
- No analytics or feedback widgets yet — Cloudflare Web Analytics (cookieless) can be added in a follow-up.
- The contact email is a Gmail address as a launch placeholder. Replace before promoting publicly.