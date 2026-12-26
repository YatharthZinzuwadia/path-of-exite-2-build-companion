import type { MetadataRoute } from 'next';
import { BUILDS } from '@/data/builds';
import { CLASSES } from '@/data/classes';
import { AREA_LIST, areaHref } from '@/lib/areas';
import { SITE_URL } from '@/lib/site';
import { TABS, tabHref } from '@/lib/tabs';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/', '/campaign', '/farming', '/areas',
    ...AREA_LIST.map((a) => areaHref(a.name)),
    // Only the picked build's Verdict is listed: the others point to it as their canonical page.
    ...BUILDS.flatMap((b) => TABS.filter((t) => t.id !== 'verdict' || b.pick).map((t) => tabHref(b.slug, t.id))),
    ...CLASSES.flatMap((c) => [`/classes/${c.id}`, ...c.ascendancies.map((a) => `/classes/${c.id}/${a.id}`)]),
  ];
  return paths.map((path) => ({ url: SITE_URL + path }));
}
