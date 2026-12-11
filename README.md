# Actsone Production Hub (`marketingactsonevn-dot.github.io`)

Central **actsone.production v1.0** portal unifying all four studio applications on one shared origin (`https://marketingactsonevn-dot.github.io/`):

| Route / App | URL | Role |
|---|---|---|
| `~/` **Production Hub** | https://marketingactsonevn-dot.github.io/ | Central launcher, keyboard shortcuts (`1`–`5`, `⌘K`, `T`), AI Agent root router |
| `kv` **KV.ARCHIVE** | https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/ | Multi-brand KV & Design Guideline console (`hince` + `BBIA`) |
| `handbook` **Actsone Production Handbook** | https://marketingactsonevn-dot.github.io/actsone-production-handbook/ | Production team handbook (BCPP program + Design) & 18 Agent Skills |
| `studio` **BCPP Brand Image Studio** | https://marketingactsonevn-dot.github.io/bcpp-brand-day/ | Light Table, Fitting Room, Shoot Planner & PDF/Sheets sync |
| `sop` **Team SOP** | https://marketingactsonevn-dot.github.io/sop/ | Team processes, roles & checklists — separate app since 05/12/2026 (`apps/team-sop`, repo `sop`) |

## Shared Cross-App Sync
- Theme: `localStorage.actsone_studio_theme` (`light` | `dark`)
- Language: `localStorage.actsone_studio_lang` (`vi` | `en` | `ko`)
- Machine discovery: [`/studio-registry.json`](https://marketingactsonevn-dot.github.io/studio-registry.json) · [`/llms.txt`](https://marketingactsonevn-dot.github.io/llms.txt)

## Development & Verification
```bash
npm install
npm run check   # Astro + TypeScript check
npm run build   # Static build to dist/
npm run verify  # Headless Chrome E2E & responsive suite
```
