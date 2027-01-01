# How the Internet Works

An interactive atlas of the internet. Press Enter and follow every message, open any packet down to its bytes, trace a path through real sea cables, and see which networks carry your traffic.

Live at [howinternetworks.com](https://howinternetworks.com).

## Run it

```
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). You need Node 22 or newer.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Static site in `.output/public` |
| `npm run check` | Lint, types, unit tests and build |
| `npm run e2e` | Playwright tests against the built site |
| `npm run originality` | Compares the lesson texts with a local research folder |

## Where things are

```
src/         Everything that does not need Vue: data, packets, maps, layouts
app/         The Nuxt application: pages, components, composables, styles
public/      Scene drawings, and redirects for Cloudflare
server/      sitemap.xml and robots.txt, written at build time
tests/e2e/   Playwright tests. Unit tests sit next to the code in src/
```

[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) explains how the parts fit together, and how to add a page.

## Deployment

Every push to `main` is built and deployed by Cloudflare Workers. [wrangler.jsonc](wrangler.jsonc) has the settings.

## Licences

The code is [MIT](LICENSE). Everything in `src/content/` and `src/topics/content/` is [CC BY-SA 4.0](LICENSE-CONTENT). The network examples come from [RouteViews](https://www.routeviews.org) (CC BY 4.0).
