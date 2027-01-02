'use client';
import { useRef, useState, type KeyboardEvent } from 'react';
import { Punch } from '@/components/animations/Punch';
import { ScrollTrigger } from '@/lib/gsap';
import { Game } from '@/components/demos/Game';
import { Judge } from '@/components/demos/Judge';
import { Checker } from '@/components/demos/Checker';
import { Tricker } from '@/components/demos/Tricker';

const TABS = [['wave', 'Read a brain wave', Game], ['judge', 'Catch a bad answer', Judge], ['check', 'Be the chatbot', Checker], ['trick', 'Trick a chatbot', Tricker]] as const;

export function Demos() {
  const [at, setAt] = useState(0), tabs = useRef<HTMLDivElement>(null);
  const go = (i: number) => { setAt(i); requestAnimationFrame(() => ScrollTrigger.refresh()); };
  const key = (e: KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const i = (at + d + TABS.length) % TABS.length; go(i); tabs.current?.querySelectorAll('button')[i].focus({ preventScroll: true });
  };
  const Demo = TABS[at][2];
  return (
    <section className="scene demos" id="demos">
      <p className="mark">Scene 5</p>
      <Punch label="Don't just read. Try it." lines={[{ t: 'Don’t just read.' }, { t: <em>Try it.</em>, in: 'push' }]} />
      <p className="lead soft">Four small demos of what my projects do. They run in your browser, and nothing you type is sent anywhere.</p>
      <div className="tabs" role="tablist" aria-label="Demos" ref={tabs} onKeyDown={key}>{TABS.map(([id, t], i) => <button key={id} type="button" role="tab" id={`tab-${id}`} aria-selected={at === i} aria-controls="demo" tabIndex={at === i ? 0 : -1} onClick={() => go(i)}>{t}</button>)}</div>
      <div className="stagebox" id="demo" role="tabpanel" aria-labelledby={`tab-${TABS[at][0]}`}><Demo key={at} /></div>
    </section>
  );
}
