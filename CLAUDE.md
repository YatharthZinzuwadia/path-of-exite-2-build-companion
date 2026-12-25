# PoE2 build companion

A static web app that shows a Path of Exile 2 player what to do at their current level, for two builds:
Duelist (Eviscerate, Master at Arms) and Monk (Poisonburst Arrow, Acolyte of Chayula).
Data is for patch 1.0.1, checked 25 Dec 2026.

The owner is new to the game and plays on weekends. Build priorities: power first, beginner-friendly second, looks third.

## Stack
Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.
It must keep working when `index.html` is opened straight from disk.

## Map
- `index.html`: page shell, tabs, footer with the patch number
- `js/app.js`: state, tree canvas, tab renderers, events
- `js/content.js`: builds, skills, gear, campaign, scores
- `css/style.css`: all styling
- `data/`: generated passive tree. Never edit by hand
- `tools/generate.py`, `tools/trees.txt`: rebuild `data/`
- `tools/check.mjs`: data integrity check

## Commands
- Run: `npx serve .`
- Check: `node tools/check.mjs` (after any change to `js/content.js` or `data/`)

## Rules
- Never invent game facts. Names and numbers for passives, gems, items and bosses need a linkable source. If you can't verify one, say so.
- Popular is not the same as strong. Say what kind of evidence a claim rests on.
- Keep saved progress working: don't rename the localStorage key or checklist ids.
- Check layout changes at 400px wide: no horizontal scrolling.
- Comment new functions and non-obvious lines, briefly.
- Keep on-screen text short. Don't add long guides or extra documents.
- Work on a branch with small commits. Ask before pushing to main or adding a dependency.

## Read when needed
- `docs/data-format.md`: before editing content or data
- `docs/updating.md`: after a game patch
