# PoE2 build companion

Static site. No build step, no dependencies, no server.

- **Run:** open `index.html`, or `npx serve .`
- **Deploy:** GitHub Pages, Vercel, Netlify or Cloudflare Pages. No build command; publish the repo root.
- **Edit:** builds, gear, skills and campaign text are in `js/content.js`. `data/` is the passive tree.
- **Check:** `node tools/check.mjs`
- **Claude Code:** instructions are in `CLAUDE.md`; `/patch-check` looks for game changes.

Progress is saved per browser. Data is for patch 1.0.1, checked 25 Dec 2026.

Fan-made, not affiliated with Grinding Gear Games. See `THIRD_PARTY_NOTICES.txt`.
