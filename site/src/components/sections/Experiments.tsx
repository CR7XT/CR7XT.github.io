'use client';
import { useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { useScene } from '@/lib/motion';
import { Punch } from '@/components/animations/Punch';
import { WaveCanvas } from '@/components/work/WaveCanvas';
import { clockAt, nightAt, NIGHT_PATH, STAGES, TELL } from '@/lib/sleep';

const NAMES = ['Awake', 'N1, drifting off', 'N2, light sleep', 'N3, deep sleep', 'REM, dreaming'];
const WHY = ['Awake waves are small and quick, with no clear slow rhythm.', 'N1 is the moment you drift off: slower than awake, but still small.', 'The short burst is a sleep spindle, a typical sign of N2.', 'Big, slow waves mean deep sleep.', 'REM looks close to being awake. Sleep labs also check eye movements and muscle tone to tell them apart.'];
const shuffle = (a: number[]) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

function Game() {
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
        <h3>Which stage is this?</h3>
        <p className="soft">This is the job SomniX is learning to do. Try it yourself.</p>
        <div className="choices" ref={box}>{opts.map((i) => <button key={i} type="button" disabled={pick !== null} className={pick === null ? '' : i === q ? 'right' : i === pick ? 'wrong' : ''} onClick={() => choose(i)}>{NAMES[i]}</button>)}</div>
        <p className="verdict" aria-live="polite">{pick !== null && `${pick === q ? 'Yes! ' : `Not quite, it is ${q ? STAGES[q] : 'awake'}. `}${WHY[q]}`}</p>
        <div className="again">{pick !== null && <button ref={next} type="button" className="btn" onClick={more}>Next wave</button>}{score[1] > 0 && <span>{score[0]} of {score[1]} right</span>}</div>
      </div>
    </div>
  );
}

export function Experiments() {
  const ref = useRef<HTMLElement>(null), line = useRef<SVGPathElement>(null), dot = useRef<HTMLElement>(null), time = useRef<HTMLElement>(null), tell = useRef<HTMLParagraphElement>(null);
  useScene(ref, () => {
    const plot = ref.current!.querySelector<HTMLElement>('.plot')!;
    let w = 0, h = 0, was = '', text = '';
    const at = (k: number) => {
      const n = nightAt(k), c = clockAt(k);
      line.current!.setAttribute('d', n.d);
      dot.current!.style.transform = `translate(${k * w}px,${(n.y / 300) * h}px)`;
      if (c !== text) { text = c; time.current!.textContent = c; }
      if (n.stage !== was) { was = n.stage; tell.current!.textContent = TELL[was]; }
    };
    const size = () => { w = plot.clientWidth; h = plot.clientHeight; };
    size();
    // the night plays by itself once you reach it; the page never stops scrolling
    const night = { k: 0 };
    at(0);
    gsap.to(night, { k: 1, duration: 9, ease: 'none', onUpdate: () => at(night.k), scrollTrigger: { trigger: '.plot', start: 'top 75%', end: 'bottom top', toggleActions: 'play none none reset', onRefresh: () => { size(); at(night.k); } } });
    gsap.utils.toArray<HTMLElement>('.hello b').forEach((b, i) => gsap.fromTo(b, { xPercent: [-8, 10, -12][i] }, { xPercent: [6, -6, 8][i], ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: true } }));
  });
  return (
    <section className="scene play" id="experiments" ref={ref}>
      <p className="mark">Scene 6</p>
      <Punch label="My curiosity doesn't sleep either." lines={[{ t: 'My curiosity' }, { t: <>doesn&rsquo;t <em>sleep</em></>, in: 'push' }, { t: 'either.', in: 'nudge' }]} />
      <Game />
      <div className="night">
        <div className="night-top"><h3>One night, five stages</h3><b ref={time}>11:00 pm</b></div>
        <div className="plotrow">
          <div className="levels" aria-hidden="true"><span>Wake</span><span>REM</span><span>N1</span><span>N2</span><span>N3</span></div>
          <div className="plot">
            <svg viewBox="0 0 1000 300" preserveAspectRatio="none" role="img" aria-label="Drawing of a typical night. Deep sleep comes mostly in the first half, and REM periods get longer toward morning."><path className="ghost" d={NIGHT_PATH} /><path className="drawn" ref={line} d={NIGHT_PATH} /></svg>
            <i ref={dot} aria-hidden="true" />
          </div>
        </div>
        <p className="tell" ref={tell}>Deep sleep comes mostly early. REM periods get longer toward morning.</p>
        <p className="tiny">A simplified drawing of a typical night, not a real recording. SomniX tries to draw this line from brain waves alone.</p>
      </div>
      <div className="hello">
        <h3 className="sr">Languages I speak</h3>
        <p><b>Hello</b><span className="scrawl">English, for work and code</span></p>
        <p><b lang="gu">નમસ્તે</b><span className="scrawl">Gujarati, happy to talk in it</span></p>
        <p><b lang="hi">नमस्ते</b><span className="scrawl">Hindi, happy to talk in it</span></p>
      </div>
    </section>
  );
}
