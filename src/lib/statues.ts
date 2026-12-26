// The Ring of Statues in the Eternal Pantheon: eight statues, and using one flips it and both its neighbours.

export const RING = 8;
/** Using these places, counted from a lowered statue, raises that one and leaves the rest as they were. */
const RAISE_ONE = [0, 2, 3, 5, 6];

/** The statues to use once each so that all are raised. `down` and the result hold places 0 to 7. */
export function statuesToUse(down: ReadonlySet<number>): Set<number> {
  const use = new Set<number>();
  for (const statue of down) {
    for (const step of RAISE_ONE) {
      const place = (statue + step) % RING;
      // Using a statue twice changes nothing, so a second mention takes it off the list.
      if (!use.delete(place)) use.add(place);
    }
  }
  return use;
}
