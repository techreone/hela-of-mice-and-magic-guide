# Hela: of Mice & Magic Guides

English guide site for **Hela: of Mice & Magic** — <https://hela-of-mice-and-magic.wiki>

A static Next.js 15 site built from [`gamewiki-base`](https://github.com/techreone/gamewiki-base). Ten long-form guides cover release times and platform differences, the walkthrough, puzzle rules, co-op, collectibles, stuck points, achievements, story, performance settings and an FAQ.

## Stack

- Next.js 15 (static export to `out/`)
- Markdown guides in `content/hela-of-mice-and-magic/posts/`
- Pagefind search, inline JSON-LD (`Article`, `BreadcrumbList`, `FAQPage`, `VideoGame`)
- Sitemap, robots and `llms.txt` generated at build time

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/
npm run lint       # frontmatter, links, SEO and template contract checks
```

## Content map

| Guide | URL |
| --- | --- |
| Release time and platforms | `/guides/hela-release-time-platforms` |
| Full walkthrough | `/guides/hela-full-walkthrough` |
| Puzzle mechanics | `/guides/hela-puzzle-mechanics` |
| Co-op guide | `/guides/hela-coop-guide` |
| Collectibles index | `/guides/hela-collectibles` |
| Stuck points | `/guides/hela-stuck-points` |
| Achievements and trophies | `/guides/hela-achievements-guide` |
| Story and characters | `/guides/hela-story-characters` |
| Settings and performance | `/guides/hela-settings-performance` |
| FAQ | `/guides/hela-faq` |

## Editorial rules

- Release date, platforms, publisher credits and system requirements follow the Steam store page and first-party platform listings.
- Pre-release or unverified values are labelled, not guessed. No invented damage numbers, drop rates or coordinates.
- No news reposts and no review aggregation.

## Deploy

Cloudflare Workers static assets (worker `hela-of-mice-and-magic-guide`), deployed from `out/` with Wrangler and served on the apex domain and `www`. See `wrangler.jsonc` and `scripts/check-deploy-config.mjs`.

Cloudflare Pages project creation was unavailable (the account is at its 10-project limit), so the same static export is served by a Workers static-asset script. The GitHub Actions workflow and local release path are both `npm run build && npx wrangler deploy`.

---

Unofficial fan site. Hela: of Mice & Magic is developed by Windup Games AB and published by Knights Peak Interactive.
