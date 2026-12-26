# Updating after a patch

1. Read the official patch notes and hotfixes: https://pathofexile2.com
2. Check every build against:
   - Maxroll guides and planners (links are in each file in `src/data/builds/`)
   - the poe.ninja ladder: https://poe.ninja/poe2/builds/conquerorsofwraeclast (changes each league)
3. Text changes go in `src/data/builds/`, `campaign.ts` or `supports.ts`. Verdict numbers go in `src/data/compare.ts`.
4. Passive tree, class and ascendancy changes:
   - `git clone https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2 ../pob`
   - Edit `tools/trees.txt` if a planner tree changed. Node ids are copied from the planner. Is there only a list of names? `tools/match_tree.py` finds the ids.
   - `python3 tools/generate.py ../pob` (add `--tree-version` if the tree folder changed)
5. Preview cards, also after adding a gem, support or item to a build: `pip install lupa`, then `python3 tools/previews.py ../pob`
6. `npm run check`
7. Update the patch number and date in `src/lib/site.ts`, `README.md` and `CLAUDE.md`.

The shipped data was built from Path of Building commit `cce19dd`.

The point-by-point order and the level for each point are computed by the generator, not copied from a guide,
and have not been tested in game.
