---
name: patch-check
description: Check whether a new Path of Exile 2 patch or a ladder shift affects any build in this app.
disable-model-invocation: true
---

1. Read the patch number and date in `src/lib/site.ts`.
2. Search for official patch notes and hotfixes since that date.
3. Look for changes to the skills, supports, ascendancies, uniques and passive nodes these builds use
   (see `src/data/builds/` and the node names in `src/data/paths/`).
4. Check the current Maxroll guides and the poe.ninja ladder for every build.
5. Reply per build with "still good" or "needs change", the evidence and links. Keep it short.

Change no files until asked.
