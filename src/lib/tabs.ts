// Tabs of a build guide. Each one has its own address.
export const TABS = [
  { id: 'now', label: 'Now', title: 'what to do at your level' },
  { id: 'tree', label: 'Tree', title: 'passive tree order' },
  { id: 'skills', label: 'Skills', title: 'skill gems and supports' },
  { id: 'gear', label: 'Gear', title: 'gear and uniques' },
  { id: 'found', label: 'Found it', title: 'what to do with a weapon or armour you found' },
  { id: 'loot', label: 'Loot', title: 'spare items, orbs and selling' },
  { id: 'campaign', label: 'Campaign', title: 'campaign checklist' },
  { id: 'fight', label: 'Fight', title: 'rotations and boss fights' },
  { id: 'verdict', label: 'Verdict', title: 'is it the right build for you?' },
] as const;
export type TabId = (typeof TABS)[number]['id'];

/** The Now tab is the guide's front page, so it has no address part of its own. */
export const tabHref = (slug: string, tab: string) => (tab === 'now' ? `/builds/${slug}` : `/builds/${slug}/${tab}`);
