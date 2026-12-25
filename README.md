# PoE2 build companion

Step-by-step Path of Exile 2 guides: pick a build, set your level, see what to do next.
Next.js, with every page pre-built. Needs Node 22.18 or newer.

- **Run:** `npm install`, then `npm run dev` and open http://localhost:3000
- **Deploy:** import the repo on Vercel; no settings needed. Elsewhere: `npm run build`, `npm start`, and set `SITE_URL` to the public address.
- **Edit:** one file per build in `src/data/builds/`. The passive tree and class data are generated.
- **Check:** `npm run check`, `npm test`, `npm run typecheck`
- **Claude Code:** instructions are in `CLAUDE.md`; `/patch-check` looks for game changes.

Progress is saved per browser, with a backup file on the Progress page. Data is for patch 1.0.1, checked 25 Dec 2026.

Fan-made, not affiliated with Grinding Gear Games. See `THIRD_PARTY_NOTICES.txt`.
