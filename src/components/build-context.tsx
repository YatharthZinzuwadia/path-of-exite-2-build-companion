'use client';
// Everything the tabs of one build share: the guide, the character, and view state that isn't saved.
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { CURRENCY } from '@/data/currency';
import { stageAt } from '@/lib/guide';
import { cursorForLevel } from '@/lib/passives';
import { openBuild, setCheck, setLevel, useCharacter } from '@/lib/progress-store';
import { START_ZOOM, type Camera } from '@/lib/draw-tree';
import { indexNames, type NameIndex } from '@/lib/previews';
import type { Build, PathData, PreviewCard, TreeData } from '@/lib/types';

type StagedTab = 'skills' | 'gear' | 'fight';
export type Passives = { tree: TreeData; path: PathData };

type BuildContextValue = {
  build: Build;
  level: number;
  changeLevel: (level: number) => void;
  checks: Record<string, 1>;
  toggle: (key: string, on: boolean) => void;
  /** Tree and path once downloaded; 'failed' when they couldn't be. */
  passives: Passives | 'failed' | null;
  /** Preview cards by the names the guide uses, once downloaded. */
  previews: NameIndex | null;
  /** Step shown on the Tree tab, or null to follow the character's level. */
  cursor: number | null;
  setCursor: (cursor: number | null) => void;
  camera: RefObject<Camera>;
  /** Stage shown on a tab: picked by hand, or the one for the current level. */
  stageOf: (tab: StagedTab) => string;
  pickStage: (tab: StagedTab, stage: string) => void;
  /** Calculator inputs, kept while switching tabs. */
  tools: Record<string, string>;
  setTool: (id: string, value: string) => void;
};

const BuildContext = createContext<BuildContextValue | null>(null);

export function useBuild() {
  const value = use(BuildContext);
  if (!value) throw new Error('useBuild needs a BuildProvider above it');
  return value;
}

/** For parts that also appear outside a build guide. */
export const useMaybeBuild = () => use(BuildContext);

export function BuildProvider({ build, children }: { build: Build; children: ReactNode }) {
  const { level, checks } = useCharacter(build.id);
  const [passives, setPassives] = useState<BuildContextValue['passives']>(null);
  const [previews, setPreviews] = useState<NameIndex | null>(null);
  const [cursor, setCursor] = useState<number | null>(null);
  const [picked, setPicked] = useState<Partial<Record<StagedTab, string>>>({});
  const [tools, setTools] = useState<Record<string, string>>({});
  const camera = useRef<Camera>({ x: 0, y: 0, s: START_ZOOM });

  useEffect(() => openBuild(build.id), [build.id]);

  // The tree is large, so it loads after the page instead of being part of it.
  useEffect(() => {
    let wanted = true;
    Promise.all([import('@/data/tree.json'), import(`@/data/paths/${build.id}.json`)]).then(
      ([tree, path]) => wanted && setPassives({ tree: tree.default as unknown as TreeData, path: path.default as unknown as PathData }),
      () => wanted && setPassives('failed'),
    );
    return () => {
      wanted = false;
    };
  }, [build.id]);

  // Previews are an extra: if they don't load, names stay plain text.
  useEffect(() => {
    let wanted = true;
    Promise.all([import(`@/data/previews/${build.id}.json`), import('@/data/previews/essences.json')]).then(
      ([cards, essences]) => wanted && setPreviews(indexNames(
        { ...(cards.default as Record<string, PreviewCard>), ...(essences.default as Record<string, PreviewCard>), ...CURRENCY }, build.shortNames)),
      () => {},
    );
    return () => {
      wanted = false;
    };
  }, [build]);

  // A new level makes every tab follow it again.
  const changeLevel = useCallback((next: number) => {
    setLevel(build.id, next);
    setCursor(null);
    setPicked({});
  }, [build.id]);

  const value = useMemo<BuildContextValue>(() => ({
    build, level, changeLevel, checks, passives, previews, cursor, setCursor, camera, tools,
    toggle: (key, on) => setCheck(build.id, key, on),
    stageOf: (tab) => picked[tab] ?? stageAt(build, level).id,
    pickStage: (tab, stage) => setPicked((all) => ({ ...all, [tab]: stage })),
    setTool: (id, text) => setTools((all) => ({ ...all, [id]: text })),
  }), [build, level, changeLevel, checks, passives, previews, cursor, picked, tools]);

  return <BuildContext value={value}>{children}</BuildContext>;
}

/** Step to show for a cursor that may be following the level. */
export const resolveCursor = (cursor: number | null, path: PathData, level: number) => cursor ?? cursorForLevel(path, level);
