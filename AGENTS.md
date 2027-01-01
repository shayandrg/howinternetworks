# Working in this repository

Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) first. In short:

- Nuxt 4, Vue 3, strict TypeScript, plain scoped CSS. No UI library and no Tailwind. Ask before adding a dependency.
- Logic goes in `src/` without Vue, and gets a unit test. `app/` only shows it.
- Reuse before you write: look in `app/components/base/`, `app/assets/css/controls.css` and `src/lib/`.
- No inline styles, except for values that are computed. Use the tokens in `app/assets/css/tokens.css`.
- Name things in full words. No `v`, `s` or `k2`.
- Never copy a component to change a detail. Give it a prop.
- A phone view reuses the state of the desktop view. Keep both working.
- Texts: plain words, short, no dashes as punctuation, no exclamation marks. Do not invent facts.
- Never type packet bytes, checksums or sequence numbers by hand. `src/packets/` works them out.

Before you push: `npm run check` and `npm run e2e`.
