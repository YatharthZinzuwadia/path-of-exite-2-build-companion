'use client';
import { useLayoutEffect } from 'react';
import { useProgress, useStorageBlocked } from '@/lib/progress-store';

/** Footer note about where progress is kept. */
export function SaveState() {
  return useStorageBlocked() ? <span className="bad">progress not saved: browser storage is blocked</span> : <span>saved in this browser</span>;
}

/** Shows the parts hidden by the script in the root layout, once saved progress has been read. */
export function Restored() {
  const progress = useProgress();
  useLayoutEffect(() => document.documentElement.classList.remove('restoring'), [progress]);
  return null;
}
