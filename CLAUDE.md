# PoE2 build companion

A web app that shows a Path of Exile 2 player what to do at their current level.
It has pages for all classes and ascendancies, and full guides for four builds so far:
Duelist (Eviscerate, Master at Arms), Monk (Poisonburst Arrow, Acolyte of Chayula),
Druid (Sunder Totem, Shaman) and Ranger (Ice Shot, Deadeye). More classes and builds follow gradually.
Data is for patch 1.0.1, checked 25 Dec 2026.

The owner is new to the game and plays on weekends. Build priorities: power first, beginner-friendly second, looks third.

## Stack
Next.js (App Router), React, TypeScript. Every page is pre-built; there is no server code yet.
Accounts and a database are planned: they go in this repo, behind `src/lib/progress-store.ts`.
Local imports in files that `tools/` or `tests/` load need the `.ts` ending, because Node runs them directly.

## Map
- `src/app/`: pages. `builds/[build]/[tab]`, `classes/[cls]/[asc]`, `campaign`, `areas/[area]`, `progress`; `globals.css` is all styling
- `src/components/`: `build-shell` (header), `build-context` (state shared by tabs), `tabs/` (one file per tab)
- `src/lib/`: logic without UI: `guide`, `passives`, `draw-tree`, `progress`, `types`; `site.ts` has the patch number
- `src/data/builds/`, `found/` (answers for found items), `extras/` (own loot orders): one file per build. `campaign`, `where` (locations), `loot` (orders for items), `how` (steps for each task, quest items), `activities` (what to do per area), `supports`, `compare`, `classes` sit next to it
- `src/data/*.json`, `src/data/paths/`, `src/data/previews/`: generated. Never edit by hand
- `tools/generate.py`, `tools/trees.txt`: rebuild the generated data; `tools/previews.py`: rebuild the preview cards

## Commands
- Run: `npm run dev`
- Check data: `npm run check` (after any change in `src/data/`)
- Logic and types: `npm test`, `npm run typecheck`
- Production build: `npm run build`

## Rules
- Decide build questions yourself from the best sources; don't ask the owner, who is new to the game. Tell them in plain words what changed.
- Never invent game facts. Names and numbers for passives, gems, items and bosses need a linkable source. If you can't verify one, say so.
- Only use sources for game version 1.0 or later. Early access (0.x) guides are out of date.
- Popular is not the same as strong. Say what kind of evidence a claim rests on.
- Keep saved progress working: don't rename the localStorage key or checklist ids.
- Check layout changes at 400px wide: no horizontal scrolling.
- Comment new functions and non-obvious lines, briefly.
- Keep on-screen text short. Don't add long guides or extra documents.
- Work on a branch with small commits. Ask before pushing to main or adding a dependency.

## Read when needed
- `docs/data-format.md`: before editing data or adding a build
- `docs/updating.md`: after a game patch
