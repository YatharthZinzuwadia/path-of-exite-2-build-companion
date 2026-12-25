'use client';
// "Campaign" tab: reward totals from ticked items, then one card per act.
import { actIndex } from '@/lib/guide';
import { useBuild } from '../build-context';
import { Acts } from '../acts';

export function CampaignTab() {
  const { build, level, checks, toggle } = useBuild();
  return <Acts checks={checks} toggle={toggle} current={actIndex(level)} milestones={build.milestones} buildId={build.id} />;
}
