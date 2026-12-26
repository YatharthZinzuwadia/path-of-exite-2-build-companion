import type { Metadata } from 'next';
import { buildBySlug, buildTitle } from '../data/builds/index.ts';
import { PATCH } from './site.ts';
import { TABS, tabHref } from './tabs.ts';

/** Title, description and canonical address of one build tab. */
export function buildMetadata(slug: string, tabId: string): Metadata {
  const build = buildBySlug(slug);
  const tab = TABS.find((t) => t.id === tabId);
  if (!build || !tab) return {};
  return {
    title: `${buildTitle(build)}: ${tab.title}`,
    description: `Path of Exile 2 ${build.cls} guide for ${buildTitle(build)}, patch ${PATCH}: ${tab.title}, step by step from level 1 to 100.`,
    alternates: { canonical: tabHref(build.slug, tab.id) },
  };
}
