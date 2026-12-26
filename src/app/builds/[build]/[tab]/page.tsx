import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ComponentType } from 'react';
import { PassiveList } from '@/components/passive-list';
import { CampaignTab } from '@/components/tabs/campaign';
import { FightTab } from '@/components/tabs/fight';
import { FoundTab } from '@/components/tabs/found';
import { GearTab } from '@/components/tabs/gear';
import { LootTab } from '@/components/tabs/loot';
import { SkillsTab } from '@/components/tabs/skills';
import { TreeTab } from '@/components/tabs/tree';
import { VerdictTab } from '@/components/tabs/verdict';
import { BUILDS, BUILD_SUMMARIES, buildBySlug } from '@/data/builds';
import { ITEM_PLANS } from '@/data/found';
import { buildMetadata } from '@/lib/build-metadata';
import { TABS, type TabId } from '@/lib/tabs';

type Props = PageProps<'/builds/[build]/[tab]'>;
// The Now tab has its own page, and these two need more data than the build.
type OwnPageTab = Exclude<TabId, 'now' | 'verdict' | 'found'>;

const CONTENT: Record<OwnPageTab, ComponentType> = {
  tree: TreeTab, skills: SkillsTab, gear: GearTab, loot: LootTab, campaign: CampaignTab, fight: FightTab,
};

export const dynamicParams = false;
export const generateStaticParams = () => BUILDS.flatMap((b) => TABS.filter((t) => t.id !== 'now').map((t) => ({ build: b.slug, tab: t.id })));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { build, tab } = await params;
  return buildMetadata(build, tab);
}

export default async function BuildTabPage({ params }: Props) {
  const { build: slug, tab } = await params;
  const build = buildBySlug(slug);
  const Content = CONTENT[tab as OwnPageTab];
  if (build && tab === 'verdict') return <VerdictTab builds={BUILD_SUMMARIES} />;
  if (build && tab === 'found') return <FoundTab plans={ITEM_PLANS[build.id] ?? []} />;
  if (!build || !Content) notFound();
  return (
    <>
      <Content />
      {tab === 'tree' && <PassiveList buildId={build.id} />}
    </>
  );
}
