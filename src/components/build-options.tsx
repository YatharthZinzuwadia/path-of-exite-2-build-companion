import type { BuildSummary } from '@/lib/types';

/** Options of a build picker, grouped by class. `value` is what the picker hands back. */
export function BuildOptions({ builds, value }: { builds: BuildSummary[]; value: 'id' | 'slug' }) {
  const classes = [...new Set(builds.map((b) => b.cls))].sort();
  return classes.map((cls) => (
    <optgroup label={cls} key={cls}>
      {builds.filter((b) => b.cls === cls).map((b) => <option key={b.id} value={b[value]}>{b.name} · {b.ascendancy}</option>)}
    </optgroup>
  ));
}
