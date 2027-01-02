'use client';
import { useState } from 'react';
import { WORDS } from '@/data/words';

/** Tap a hard word, read what it means. */
export function Words({ only, title = 'Words you may not know' }: { only?: string[]; title?: string }) {
  const list = only ?? Object.keys(WORDS);
  const [w, set] = useState(list[0]);
  return (
    <div className="gloss">
      <h3>{title}</h3>
      <div className="seg" role="group" aria-label={title}>{list.map((k) => <button key={k} type="button" aria-pressed={w === k} onClick={() => set(k)}>{k}</button>)}</div>
      <p aria-live="polite"><b>{w}.</b> {WORDS[w]}</p>
    </div>
  );
}
