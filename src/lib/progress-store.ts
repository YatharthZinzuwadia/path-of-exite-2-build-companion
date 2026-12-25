'use client';
// Live progress in the browser. Every read and write goes through here, so adding accounts later means
// changing read() and write() to also talk to a server; no page has to change.
import { useSyncExternalStore } from 'react';
import { clampLevel } from './guide.ts';
import { EMPTY_CHARACTER, EMPTY_PROGRESS, STORAGE_KEY, parseProgress, withCharacter, type Progress } from './progress.ts';

let current: Progress | null = null;
let blocked = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

// Storage can be blocked or hold bad JSON; both mean starting fresh.
function read(): Progress {
  try {
    return parseProgress(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')) ?? EMPTY_PROGRESS;
  } catch {
    return EMPTY_PROGRESS;
  }
}

function write(next: Progress) {
  current = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    blocked = false;
  } catch {
    blocked = true;
  }
  notify();
}

// Another tab saved: drop the cached copy so this tab doesn't overwrite it with an old one.
function onStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) {
    current = null;
    notify();
  }
}

function subscribe(listener: () => void) {
  if (!listeners.size) window.addEventListener('storage', onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener('storage', onStorage);
  };
}

const snapshot = () => (current ??= read());

/** Whole progress. Pages are pre-built without it, so the first render always sees an empty one. */
export const useProgress = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY_PROGRESS);
export const useStorageBlocked = () => useSyncExternalStore(subscribe, () => blocked, () => false);
export const useCharacter = (id: string) => useProgress().characters[id] ?? EMPTY_CHARACTER;

export const setLevel = (id: string, level: number) =>
  write(withCharacter(snapshot(), id, { level: clampLevel(level) }, Date.now()));

export function setCheck(id: string, key: string, on: boolean) {
  const checks = { ...(snapshot().characters[id] ?? EMPTY_CHARACTER).checks };
  if (on) checks[key] = 1;
  else delete checks[key];
  write(withCharacter(snapshot(), id, { checks }, Date.now()));
}

export function openBuild(id: string) {
  if (snapshot().build !== id) write({ ...snapshot(), build: id });
}

export function removeCharacter(id: string) {
  const { [id]: _, ...characters } = snapshot().characters;
  write({ ...snapshot(), build: snapshot().build === id ? null : snapshot().build, characters });
}

export const exportProgress = () => JSON.stringify(snapshot(), null, 2);

/** Replaces progress with a backup. Returns false, changing nothing, when the text isn't one. */
export function importProgress(text: string): boolean {
  try {
    const next = parseProgress(JSON.parse(text));
    if (!next) return false;
    write(next);
    return true;
  } catch {
    return false;
  }
}
