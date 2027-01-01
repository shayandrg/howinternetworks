# Architecture

The site is a static Nuxt 4 application. Every page is prerendered, and there is no server code at runtime.

## Two halves

**`src/` knows nothing about Vue.** It holds the data and the logic: building packets, finding a path through cables, placing boxes in a graph. All of it is strict TypeScript with unit tests.

**`app/` shows it.** A page creates one composable, which holds the state, and hands it to a desktop and a phone component. Those are made of small components.

```
src/lessons/data/https.json ──┐
src/lessons/clock.ts ─────────┼─> useLessonPlayer ─> LessonPage ─> LessonDesktop ─> LessonScene
src/packets/open.ts ──────────┘                                 └> LessonMobile     LessonTimeline ...
```

| Folder in `src/` | What is in it |
| --- | --- |
| `navigation.ts` | Every subject, protocol and page. The menus, the sitemap and prerendering all read it. |
| `lessons/` | The three animated lessons (HTTPS, DNS, TCP): timing, messages and scenes |
| `packets/` | Builds every packet byte by byte, with real lengths and checksums, and explains each field |
| `topics/` | The 28 topics, and the adapter that shows protocol lessons the same way |
| `content/` | The 36 other protocol lessons, with their schema and example addresses |
| `cables/` | The cable atlas, the map camera, the canvas painter and the path finder |
| `networks/` | Saved routing examples, the graph layout and live lookups at RIPE |
| `lib/` | Small helpers |

## Conventions

- **State:** a composable returns `proxyRefs({ ... })`, so templates read `player.time` and call `player.toggle()`. Components never change state directly.
- **Styles:** scoped, with the tokens from `app/assets/css/tokens.css`. Building blocks used everywhere are in `controls.css`. Sizes that differ on a phone are custom properties, which the phone component sets once.
- **Colour:** protocol families have a tone. Set `--tone` with `toneColor(family)` and let the CSS do the rest.
- **Phones:** `useIsPhone()` is false until the page is mounted, so it always matches the prerendered HTML.
- **Motion:** `useAnimationLoop` stops by itself on unmount. Ask `prefersReducedMotion()` before starting one.
- **Raw HTML** is only ever artwork from this repository.

## Add a topic

1. Draw the scene and save it as `public/scenes/<slug>.json` with `svg`, `routes` and `labels`.
2. Add the slug to `src/topics/catalog.ts`.
3. Write its steps in `src/topics/content/<subject>.ts`. The tests check that every path follows a drawn road.

The menu, the page and the sitemap follow from the catalog.

## Add a protocol lesson

1. Write `src/content/flows/<slug>.ts` and register it in `src/content/index.ts`. See the [content guide](CONTENT-GUIDE.md).
2. Draw its scene, as above.
3. Add a line to `PROTOCOLS` in `src/navigation.ts`.

## Change a packet

Do not type bytes or checksums. Conversations are in `src/packets/conversations.ts`, and the contents of messages in `contents.ts`. A byte is `null` when nobody outside the conversation could know it.
