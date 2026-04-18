# maw — landing + plugin marketplace

> The public face of [maw-js](https://github.com/Soul-Brews-Studio/maw-js) at **https://maw.soulbrews.studio** (coming soon).

## Status

🟡 **Proposal stage.** See [PROPOSAL.md](./PROPOSAL.md) for the design spec.

- Domain: `maw.soulbrews.studio` (reserved; DNS not yet configured)
- Hosting target: GitHub Pages (v1), Cloudflare Pages possible (v2)
- Plugin registry: [Soul-Brews-Studio/maw-plugin-registry](https://github.com/Soul-Brews-Studio/maw-plugin-registry) — source of truth
- Tracking issue: [Soul-Brews-Studio/maw-js#515](https://github.com/Soul-Brews-Studio/maw-js/issues/515)

## What lives here

- **Landing page** (`index.html`) — hero + install snippet + featured plugins
- **Marketplace** (`/plugins/`) — searchable index fed by the registry's `registry.json`
- **Docs** (`/docs/`) — quickstart, architecture, contribution guide (links out to `maw-js/docs/`)
- **Blog/changelog** (`/blog/` — future) — alpha release notes, ecosystem updates

## What does NOT live here

- **CLI source code** → [maw-js](https://github.com/Soul-Brews-Studio/maw-js)
- **Plugin code** → their own repos (e.g., [maw-cross-team-queue](https://github.com/Soul-Brews-Studio/maw-cross-team-queue))
- **Registry manifest** → [maw-plugin-registry](https://github.com/Soul-Brews-Studio/maw-plugin-registry)
- **Oracle vaults** → each oracle's own repo

This is purely the public web surface.

## Develop locally

(Once scaffolded with a framework — Vite? Astro? plain HTML? — see PROPOSAL.md §5)

```bash
bun install
bun run dev
```

## License

BUSL-1.1 (matches maw-js core).

## Related

- [Soul-Brews-Studio/maw-js](https://github.com/Soul-Brews-Studio/maw-js) — the CLI itself
- [Soul-Brews-Studio/maw-plugin-registry](https://github.com/Soul-Brews-Studio/maw-plugin-registry) — registry manifest
- [Soul-Brews-Studio/maw-cross-team-queue](https://github.com/Soul-Brews-Studio/maw-cross-team-queue) — first community plugin
