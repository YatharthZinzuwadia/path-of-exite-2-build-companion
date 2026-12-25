# Data format

## js/content.js
- `BUILDS.duel`, `BUILDS.monk`
  - `stages`: `{id, from, to, name}` level ranges. `loadout`, `rot`, `gear` and `spirit` are keyed by stage id.
  - `skills`: name -> `{t: uncut gem level, lv: unlock level, attr, role, what}`
  - `loadout`: `{s: skill, set: 'I'|'II', sup: [supports in socket order], isNew, tip}`
  - `asc`: rows of `[order, where, what to take, why]`
  - `uniques`: rows of `[item, base, required level, when, importance, cheaper option]`
- `SUP`: support name -> Uncut Support level (0 = lineage support)
- `ACTS`: `{name, lv, hub, boss, items: [[id, task, reward, {wp, sp, fire, cold, light}]], duel, monk}`
- `SCORES`: `[metric, Duelist, Monk]`, out of 10. These are opinions, not measurements.

## data/ (generated)
- `TREE_DATA`: `n` = `[x, y, type]`, `e` = edges
- `PATH_DATA[build]`: `start`, `act` (ordered allocate and refund steps), `info` (name and stats by node index)

## Still hard-coded in js/app.js
Refund prices, weapon bases for the calculators, crafting steps, loot rules, the campaign tip,
and the whole Verdict tab (winner, ladder numbers, nerf table, source links).
