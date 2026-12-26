'use client';
// In-game style preview cards: hover on a computer, tap on a phone, or focus with the keyboard.
import Link from 'next/link';
import { createContext, use, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { CURRENCY_SHORT } from '@/data/currency';
import { nodeCard } from '@/lib/passives';
import { SUP } from '@/data/supports';
import { at, finder, gemLevel, splitNames, type TextPart } from '@/lib/previews';
import { whereOf } from '@/lib/where';
import { THING_CARDS, thingFinder } from '@/lib/things';
import type { PreviewCard } from '@/lib/types';
import { useMaybeBuild, type Passives } from './build-context';
import { WhereLine } from './where';

/** Where the card belongs: the box of the name, or a point on the tree. */
type Box = { left: number; right: number; top: number; bottom: number };
/** pinned = opened by a tap or click, so it stays until dismissed. */
type Open = { card: PreviewCard; box: Box; pinned: boolean };
type Previews = { show: (open: Open) => void; hide: (force?: boolean) => void; open: Open | null };

const PreviewContext = createContext<Previews | null>(null);
export const usePreviews = () => use(PreviewContext)!;

/** Holds the one card that can be open. */
export function PreviewProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<Open | null>(null);
  // Leaving a name closes a hover card but not a pinned one.
  const hide = useCallback((force = false) => setOpen((now) => (now?.pinned && !force ? now : null)), []);
  const value = useMemo(() => ({ open, show: setOpen, hide }), [open, hide]);

  useEffect(() => {
    if (!open) return;
    const close = () => hide(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    // Names handle their own presses; the card itself can be scrolled and selected.
    const onPress = (e: Event) => !(e.target as Element).closest?.('.has-preview, .preview') && close();
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPress);
    window.addEventListener('scroll', close);
    window.addEventListener('resize', close);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPress);
      window.removeEventListener('scroll', close);
      window.removeEventListener('resize', close);
    };
  }, [open, hide]);

  return <PreviewContext value={value}>{children}{open && <FloatingCard {...open} />}</PreviewContext>;
}

/** A name that opens its card. */
function Trigger({ card, children }: { card: PreviewCard; children: ReactNode }) {
  const { open, show, hide } = usePreviews();
  const isOpen = open?.card === card;
  const press = (e: { currentTarget: HTMLElement; preventDefault: () => void; stopPropagation: () => void }) => {
    // Some names sit inside a checkbox label, which must not be ticked by this.
    e.preventDefault();
    e.stopPropagation();
    if (isOpen && open.pinned) hide(true);
    else show({ card, box: e.currentTarget.getBoundingClientRect(), pinned: true });
  };
  const peek = (e: { currentTarget: HTMLElement }) => {
    if (!open?.pinned) show({ card, box: e.currentTarget.getBoundingClientRect(), pinned: false });
  };
  return (
    <span className="has-preview" role="button" tabIndex={0} aria-expanded={isOpen} aria-describedby={isOpen ? 'preview' : undefined}
      onPointerEnter={(e) => e.pointerType === 'mouse' && peek(e)} onPointerLeave={() => hide()}
      onFocus={(e) => e.currentTarget.matches(':focus-visible') && peek(e)} onBlur={() => hide()}
      onClick={(e: MouseEvent<HTMLElement>) => press(e)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && press(e)}>
      {children}
    </span>
  );
}

/** A gem, item or currency by its exact name. Plain text when there is no card for it. */
export function Preview({ name, children = name }: { name: string; children?: string }) {
  const card = useMaybeBuild()?.previews?.cards[name];
  return card ? <Trigger card={card}>{children}</Trigger> : children;
}

const currencyFinder = finder(CURRENCY_SHORT);

/** Text in which every known name opens its card: the build's gems and items, then people, areas and quest items.
 * `currency` also accepts short names such as "Regal". */
export function Named({ children, currency }: { children: string; currency?: boolean }) {
  const previews = useMaybeBuild()?.previews;
  const own = previews ? splitNames(children, previews.find).flatMap((part) => (currency && !part.card ? splitNames(part.text, currencyFinder) : part)) : [{ text: children }];
  return own.flatMap((part: TextPart) => (part.card
    ? [{ text: part.text, card: previews!.cards[part.card] }]
    : splitNames(part.text, thingFinder).map(({ text, card }) => ({ text, card: card ? THING_CARDS[card] : undefined }))))
    .map(({ text, card }, i) => (card ? <Trigger key={i} card={card}>{text}</Trigger> : text));
}

/** A passive by its place on the tree, as it is after step `at`. */
export function PassivePreview({ tree, path, node, at }: Passives & { node: number; at: number }) {
  const card = useMemo(() => nodeCard(tree, path, node, at), [tree, path, node, at]);
  return <Trigger card={card}>{card.name}</Trigger>;
}

export const PreviewHint = () => <>Hover or tap a <span className="hint">dotted name</span> to preview it.</>;

const GAP = 8;
/** Places the card under or above its name. A card too tall for both goes beside it, if the window is wide enough. */
function FloatingCard({ card, box, pinned }: Open) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const below = window.innerHeight - box.bottom - GAP * 2;
    const above = box.top - GAP * 2;
    el.style.maxHeight = '';
    const { offsetWidth: width, offsetHeight: height } = el;
    const pageWidth = document.documentElement.clientWidth;
    const beside = [box.right + GAP, box.left - GAP - width].find((x) => x >= GAP && x + width <= pageWidth - GAP);
    if (height > Math.max(below, above) && beside !== undefined) {
      el.style.maxHeight = `${window.innerHeight - GAP * 2}px`;
      el.style.left = `${beside}px`;
      el.style.top = `${Math.max(GAP, Math.min(box.top, window.innerHeight - GAP - el.offsetHeight))}px`;
    } else {
      const under = height <= below || below >= above;
      el.style.maxHeight = `${under ? below : above}px`;
      el.style.top = `${under ? box.bottom + GAP : box.top - GAP - el.offsetHeight}px`;
      el.style.left = `${Math.max(GAP, Math.min(pageWidth - width - GAP, (box.left + box.right - width) / 2))}px`;
    }
    el.scrollTop = 0;
  }, [card, box]);
  const look = card.lineage ? 'unique' : card.kind;
  return (
    <div className={`preview ${look} ${pinned ? 'pinned' : ''}`} id="preview" role="tooltip" ref={ref}>
      <CardText card={card} />
    </div>
  );
}

const Lines = ({ lines, className }: { lines: string[]; className?: string }) => lines.length > 0 && (
  <div className={className}>{lines.map((line, i) => line && <p key={i}>{line}</p>)}</div>
);

function CardText({ card }: { card: PreviewCard }) {
  const level = useMaybeBuild()?.level ?? 1;
  const gem = card.levels ? gemLevel(card, level) : 1;
  const needLevel = card.levels?.[gem - 1] ?? 0;
  // Attribute needs of 0 are not shown.
  const needs = (card.needs ?? []).map(([label, value]) => [label, at(value, gem)] as const).filter(([, value]) => Number(value) > 0);
  const requires = [needLevel > 1 && `Level ${needLevel}`, ...needs.map(([label, value]) => (label === 'Level' ? `Level ${value}` : `${value} ${label}`))].filter(Boolean);
  const tooLow = level < Math.max(needLevel, Number(needs.find(([label]) => label === 'Level')?.[1] ?? 0));
  const kind = card.kind === 'support' ? `${card.lineage ? 'Lineage support' : 'Support'} gem` : card.kind === 'gem' ? `${card.type} skill gem` : card.type;

  const where = whereOf(card, SUP[card.name]);

  return (
    <>
      <header><b>{card.name}</b>{card.base && <b>{card.base}</b>}</header>
      <div className="props">
        <p className="muted">{kind}{card.tags && ` · ${card.tags}`}</p>
        {card.levels && <p>Gem level <b>{gem}</b> <span className="muted">{tooLow ? '(lowest)' : `(best at level ${level})`}</span></p>}
        {card.facts?.map(([label, value]) => at(value, gem) && <p key={label}><span className="muted">{label}:</span> {at(value, gem)}</p>)}
        {card.kind === 'unique' && !!card.facts?.length && <p className="muted small">Base values, before the modifiers</p>}
        {requires.length > 0 && <p className={tooLow ? 'bad' : undefined}>Requires {requires.join(', ')}</p>}
        {card.weapon && <p><span className="muted">Weapon:</span> {card.weapon}</p>}
      </div>
      {card.text && <p className="about">{card.text}</p>}
      {card.implicits && <Lines className="mods" lines={card.implicits} />}
      {card.mods && <Lines className="mods" lines={card.mods} />}
      {card.sections?.map(({ title, lines }, i) => (
        <div className="mods" key={i}>
          {title && <p className="part">{title}</p>}
          {lines.map((line, j) => at(line, gem) && <p key={j}>{at(line, gem)}</p>)}
        </div>
      ))}
      {card.choose && <div className="mods"><p className="part">{card.choose.pick} {card.choose.lines.length ? 'of these' : 'modifiers that differ on each copy'}</p>{card.choose.lines.map((line) => <p key={line}>{line}</p>)}</div>}
      {card.href && <p><Link href={card.href}>{card.kind === 'area' ? 'Open this area' : 'Open its area'}</Link></p>}
      {where && <p><WhereLine where={where} /></p>}
      {card.options && <div className="mods"><p className="muted">Choose one:</p>{card.options.map(({ name, stats }) => <div key={name}><p className="part">{name}</p>{stats.filter((line) => !card.mods?.includes(line)).map((line) => <p key={line}>{line}</p>)}</div>)}</div>}
    </>
  );
}
