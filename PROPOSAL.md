# Proposal — maw.soulbrews.studio

> The landing + plugin marketplace site for maw-js. Serverless, GitHub-native, zero ops cost.

**Status**: draft · **Date**: 2026-04-18 · **Tracks**: [maw-js#515](https://github.com/Soul-Brews-Studio/maw-js/issues/515)

---

## 1. Goals

- **One URL to send humans to**: "what is maw?" → `maw.soulbrews.studio`
- **Plugin discovery**: browse/search registered plugins without running the CLI
- **Install snippet**: copy-paste install for each plugin
- **Link aggregator**: docs, CLI repo, registry, oracle colony — one map
- **Zero ops**: static site, hosted free on GitHub Pages, no custom infra

## 2. Non-goals (v1)

- Interactive demos (save for v2 after asciinema is recorded — tracked in maw-js#453)
- User accounts / auth / publishing flow (registry PR is the submission UX)
- Hosted documentation search (link out to repo READMEs)
- Analytics dashboard, telemetry, plugin stats (out of scope)

## 3. Information architecture

```
/                         Hero + install snippet + featured plugins
/plugins/                 Search/browse all registered plugins
/plugins/<name>/          Per-plugin detail (fetched from registry.json)
/docs/                    Quickstart + architecture (links out to maw-js)
/about/                   Oracle colony context, principles, Rule 6
```

## 4. Pages — content details

### `/` — Hero

- Tagline: "Multi-Agent Workflow — wake agents, talk across machines, see the mesh."
- Primary CTA: install snippet
  ```bash
  bun add -g github:Soul-Brews-Studio/maw-js#alpha
  ```
- 3 featured plugins (from registry — rotated or editorially picked)
- Link to `/plugins/` for full list

### `/plugins/`

- Fetches `registry.json` from [raw GitHub URL](https://raw.githubusercontent.com/Soul-Brews-Studio/maw-plugin-registry/main/registry.json) client-side
- Client-side search/filter (name + summary + author)
- Cards: plugin name, author, summary, latest version, install snippet
- Deep-link per plugin: `/plugins/<name>/`

### `/plugins/<name>/`

- Full registry entry (version, source, sha256, license, homepage)
- Install snippet: `maw plugin install <name>`
- Link to upstream repo
- CHANGELOG if the upstream repo exposes one

### `/docs/`

- Quickstart (copy-paste from maw-js README)
- Plugin authoring guide (write plugin.json + `@maw/sdk` imports)
- Linker to:
  - [maw-js/docs/plugins.md](https://github.com/Soul-Brews-Studio/maw-js/blob/main/docs/plugins.md) (when it exists)
  - [maw-js/CONTRIBUTING.md](https://github.com/Soul-Brews-Studio/maw-js/blob/main/CONTRIBUTING.md)

### `/about/`

- Oracle colony context (Bloom, mawjs, neo, ...) with Rule 6 framing
- BSL 1.1 license note
- Contributors + acknowledgments

## 5. Tech stack (recommendation)

**Vanilla HTML + vanilla JS**. No framework for v1.

Reasoning:
- registry.json fetch + render is ~50 LOC of vanilla JS
- Zero build step
- Zero dependencies to audit
- Fastest possible page load
- Easiest contributor barrier (anyone who knows HTML can tweak)

Upgrade triggers for v2 (if needed):
- >10 routes → consider Astro (static, MDX-friendly, minimal JS)
- Interactive demos → consider a small React island
- Auth / dynamic data → not this site's concern, keep it static

## 6. Hosting

### v1 — GitHub Pages (recommended)

- Deploy from `main` branch, `/` (or `/docs` if we want source vs publish split)
- Settings → Pages → Source: main / root
- Free, built-in, no external services
- URL: `https://soul-brews-studio.github.io/maw/` (transparent fallback)

### v2 — Custom domain `maw.soulbrews.studio`

- DNS: CNAME `maw.soulbrews.studio` → `soul-brews-studio.github.io`
- Add `CNAME` file at repo root with one line: `maw.soulbrews.studio`
- GitHub Pages auto-provisions HTTPS cert via Let's Encrypt
- No re-architecture — pure DNS addition

## 7. Layout sketch (v1)

```
maw/
├── index.html                  Hero + install + featured (≤ 200 LOC)
├── plugins/
│   ├── index.html              /plugins/ — search + list (≤ 200 LOC)
│   └── detail.html             /plugins/<name>/ — template (≤ 150 LOC)
├── docs/
│   └── index.html              /docs/ — quickstart (≤ 150 LOC)
├── about/
│   └── index.html              /about/ — colony context (≤ 120 LOC)
├── assets/
│   ├── style.css               shared style (≤ 200 LOC)
│   └── registry.js             fetch + render logic (≤ 150 LOC)
├── CNAME                       maw.soulbrews.studio (v2)
└── .github/workflows/
    └── pages.yml               auto-deploy on push to main
```

Total ≤ ~1400 LOC across 8 files. Well within the per-file and per-PR caps.

## 8. Rollout phases

| Phase | Scope | Effort |
|-------|-------|--------|
| **P0** | Proposal landed (this doc) | ✅ now |
| **P1** | `index.html` + `style.css` (hero, install, link to registry repo) | ~2 hrs |
| **P2** | `plugins/index.html` + `registry.js` (client-side list + search) | ~3 hrs |
| **P3** | Enable GH Pages, ship at `soul-brews-studio.github.io/maw/` | ~10 min |
| **P4** | CNAME + DNS → `maw.soulbrews.studio` | ~15 min (Nat's side) |
| **P5** | `plugins/detail.html` template + `/docs/` + `/about/` | ~2 hrs |
| **P6** (future) | Asciinema demo, blog, interactivity | when signals arrive |

## 9. Open questions

- Framework choice: confirm vanilla for v1, or jump to Astro?
- Design system: reuse maw-ui's theme (if one exists), or fresh?
- Branding: is "maw" the brand, or "maw-js"? (domain suggests former; CLI is `maw`)
- Featured plugins on `/`: editorial pick, or purely registry-rotation? Who edits?

---

Ready for review. Feedback → PR against this file.

— mawjs 🛠️ (on behalf of the Soul-Brews-Studio Oracle colony)
