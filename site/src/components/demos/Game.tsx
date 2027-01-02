'use client';
import { useRef, useState } from 'react';
import { WaveCanvas } from '@/components/work/WaveCanvas';
import { STAGES } from '@/lib/sleep';

const NAMES = ['Awake', 'N1, drifting off', 'N2, light sleep', 'N3, deep sleep', 'REM, dreaming'];
const WHY = ['Awake waves are small and quick, with no clear slow rhythm.', 'N1 is the moment you drift off: slower than awake, but still small.', 'The short burst is a sleep spindle, a typical sign of N2.', 'Big, slow waves mean deep sleep.', 'REM looks close to being awake. Sleep labs also check eye movements and muscle tone to tell them apart.'];
const shuffle = (a: number[]) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

export function Game() {
  const [q, setQ] = useState(3), [opts, setOpts] = useState([1, 3, 4]), [pick, setPick] = useState<number | null>(null), [score, setScore] = useState([0, 0]);
  const box = useRef<HTMLDivElement>(null), next = useRef<HTMLButtonElement>(null);
  const choose = (i: number) => { setPick(i); setScore(([g, n]) => [g + +(i === q), n + 1]); requestAnimationFrame(() => next.current?.focus({ preventScroll: true })); };
  const more = () => {
    let n = q; while (n === q) n = Math.floor(Math.random() * 5);
    setQ(n); setPick(null); setOpts(shuffle([n, ...shuffle([0, 1, 2, 3, 4].filter((i) => i !== n)).slice(0, 2)]));
    requestAnimationFrame(() => box.current?.querySelector('button')?.focus({ preventScroll: true }));
  };
  return (
    <div className="game" id="game">
      <div className="screen"><WaveCanvas stage={q} label="A drawn brain wave to guess" /></div>
      <div className="ask">
        <h3>Which kind of sleep is this?</h3>
        <p className="soft">Hint: the deeper the sleep, the slower and taller the wave. This is the job SomniX is learning. The waves are drawings.</p>
        <div className="choices" ref={box}>{opts.map((i) => <button key={i} type="button" disabled={pick !== null} className={pick === null ? '' : i === q ? 'right' : i === pick ? 'wrong' : ''} onClick={() => choose(i)}>{NAMES[i]}</button>)}</div>
        <p className="verdict" aria-live="polite">{pick !== null && `${pick === q ? 'Yes! ' : `Not quite, it is ${q ? STAGES[q] : 'awake'}. `}${WHY[q]}`}</p>
        <div className="again">{pick !== null && <button ref={next} type="button" className="btn" onClick={more}>Next wave</button>}{score[1] > 0 && <span>{score[0]} of {score[1]} right</span>}</div>
      </div>
    </div>
  );
}
