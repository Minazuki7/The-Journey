# Traveler Between Realms

Dual-world personal portfolio: Classic (professional) and Fantasy (cinematic).

## Tech

- Next.js (App Router)
- TailwindCSS
- Framer Motion
- Local JSON CMS (Setter)

## Getting Started

1. Install deps:

```bash
pnpm i # or npm i / yarn
```

2. Create env:

```bash
# Manually create .env.local and set SETTER_TOKEN
# Example:
# SETTER_TOKEN=dev-token
```

3. Dev server:

```bash
pnpm dev
```

## Routes

- `/` The Nexus portal
- `/classic` Professional home
- `/classic/about` Example classic page
- `/fantasy` Fantasy hub
- `/fantasy/realms/origin` Origin realm (About)
- `/setter` Admin UI for JSON

## CMS (Setter)

- Data in `content/` directory
- Read: `GET /api/setter/get?file=bio.json`
- Update: `POST /api/setter/update?file=bio.json` with header `Authorization: Bearer <SETTER_TOKEN>`

## Static Export

Set `STATIC_EXPORT=true` in env at build to enable export-compatible output.

## Notes

- Keyboard shortcuts: `M` toggle Classic/Fantasy, `L` toggle Light/Dark
- Fantasy light/dark use gradient backgrounds with subtle starfield
# The-Journey
# The-Journey
# The-Journey
