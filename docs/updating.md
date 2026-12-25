# Updating after a patch

1. Read the official patch notes and hotfixes: https://pathofexile2.com
2. Check both builds against:
   - Maxroll guides and planners (links are in `js/content.js`)
   - the poe.ninja ladder: https://poe.ninja/poe2/builds/conquerorsofwraeclast (changes each league)
3. Text changes go in `js/content.js`. Verdict numbers go in `renderVerdict()` in `js/app.js`.
4. Passive tree changes:
   - `git clone https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2 ../pob`
   - Edit `tools/trees.txt` if a planner tree changed. There is no importer: node ids are copied from the planner.
   - `python3 tools/generate.py ../pob` (add `--tree-version` if the tree folder changed)
5. `node tools/check.mjs`
6. Update the patch number and date in `index.html`, `README.md` and `CLAUDE.md`.

The shipped data was built from Path of Building commit `cce19dd`.

The point-by-point order and the level for each point are computed by the generator, not copied from a guide,
and have not been tested in game.
