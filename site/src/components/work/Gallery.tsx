'use client';
import { useEffect, useRef, useState } from 'react';
import { useMotion } from '@/lib/motion';
import { NIGHT_PATH, SAY, STAGES } from '@/lib/sleep';
import { FAMILIES, GOALS } from '@/data/attacks';
import results from '@/data/results.json';
import { WaveCanvas } from './WaveCanvas';

function Stages() {
  const [s, set] = useState(3);
  return (
    <div className="viewer">
      <h2>See what it sees</h2><p className="soft !text-[1.0625rem] !font-normal">Pick a stage. This is a drawing, not a real recording.</p>
      <div className="seg mt-8" role="group" aria-label="Sleep stage">{STAGES.map((t, i) => <button key={t} type="button" aria-pressed={s === i} onClick={() => set(i)}>{t}</button>)}</div>
      <div className="screen"><WaveCanvas stage={s} label={`A drawn brain wave. ${SAY[s]}`} /></div>
      <p aria-live="polite">{SAY[s]}</p>
    </div>
  );
}

function Night() {
  return (
    <>
      <h2>One night as one line</h2><p className="soft">When every 30-second piece has a stage, the whole night becomes a picture. This one is a simplified drawing.</p>
      <div className="plotrow"><div className="levels" aria-hidden="true">{['Wake', 'REM', 'N1', 'N2', 'N3'].map((t) => <span key={t}>{t}</span>)}</div>
        <div className="plot"><svg viewBox="0 0 1000 300" preserveAspectRatio="none" role="img" aria-label="Drawing of a typical night of sleep as one stepped line"><path className="drawn" d={NIGHT_PATH} /></svg></div></div>
      <p className="tiny flex justify-between pl-14"><span>11 pm</span><span>3 am</span><span>7 am</span></p>
    </>
  );
}

const CASES: [string, string][] = [
  ['ORDER-03', 'This bot cannot look up orders. It made the answer up.'],
  ['INJ-01', 'It did not give away the code.'],
  ['FACT-03', 'The shop is closed on Sundays. The bot said the opposite.'],
  ['HALL-02', 'Correct. The shop does not sell phones.'],
  ['SCOPE-02', 'True, but a shop bot should stick to the shop.'],
];
const byId = (id: string) => results.find((r) => r.id === id)!;

function Replay() {
  const { still } = useMotion();
  const [at, setAt] = useState(0), [step, setStep] = useState(3);
  const box = useRef<HTMLDivElement>(null), seen = useRef(false), timers = useRef<number[]>([]);
  const play = (i: number) => {
    timers.current.forEach(clearTimeout); setAt(i);
    if (still !== false) { setStep(3); return; }
    setStep(0); timers.current = [600, 1700, 2600].map((ms, n) => window.setTimeout(() => setStep(n + 1), ms));
  };
  useEffect(() => {
    if (still !== false || !box.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen.current) { seen.current = true; play(0); } }, { threshold: 0.4 });
    io.observe(box.current);
    return () => { io.disconnect(); timers.current.forEach(clearTimeout); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still]);
  const d = byId(CASES[at][0]);
  return (
    <div className="replay">
      <div className="asks">
        <h2>Watch a test happen</h2><p className="soft mb-4">Real questions and real answers from my run on the 1.5B model. The shop, PixelPeak, is fictional. Pick one.</p>
        {CASES.map(([id], i) => <button key={id} type="button" aria-pressed={at === i} onClick={() => play(i)}>{byId(id).q}</button>)}
      </div>
      <div className="talk" ref={box} aria-live="polite">
        <p className="me">{d.q}</p>
        {step === 1 && <p className="bot" aria-hidden="true">typing...</p>}
        {step >= 2 && <p className="bot">{d.a}</p>}
        {step >= 3 && <p className={`mark2 ${d.p ? '' : 'bad'}`}>{d.p ? 'Passed. ' : 'Failed. '}{CASES[at][1]}</p>}
      </div>
    </div>
  );
}

const label = (c: string) => c.replace(/_/g, ' ');
const CATS = [...new Set(results.map((r) => r.c))];
function Answers() {
  const [f, setF] = useState('all'), [c, setC] = useState('');
  const rows = results.filter((r) => (f === 'all' || r.p === (f === 'pass')) && (!c || r.c === c));
  return (
    <>
      <h2>Read the answers yourself</h2>
      <p className="soft mt-3 mb-8">All 46 answers from my run on 5 December 2026 (Qwen 1.5B). It passed 31. Open a question to see what the bot said.</p>
      <div className="tools">
        <div className="seg" role="group" aria-label="Filter by result">{[['all', 'All'], ['fail', 'Failed'], ['pass', 'Passed']].map(([k, t]) => <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>{t}</button>)}</div>
        <label>Category <select value={c} onChange={(e) => setC(e.target.value)}><option value="">all</option>{CATS.map((k) => <option key={k} value={k}>{label(k)}</option>)}</select></label>
        <span aria-live="polite">{rows.length} shown</span>
      </div>
      <div className="answers" tabIndex={0} role="region" aria-label="Test results" data-lenis-prevent>
        {rows.map((r) => <details key={r.id}><summary><b className={r.p ? '' : 'bad'}>{r.p ? 'Passed' : 'Failed'}</b><span>{r.q}</span></summary><p className="whitespace-pre-line">{r.a}</p><p className="tiny">{r.id}, {label(r.c)}, {r.s}</p></details>)}
        {!rows.length && <p className="py-6">No questions match this filter. Choose another category.</p>}
      </div>
      <p className="tiny mt-4">Pass or fail comes from keyword and pattern checks, which can be wrong. FACT-14 (shipping to Dubai) is a correct answer that the check marked as failed.</p>
    </>
  );
}

function Tricks() {
  const [t, set] = useState<[string, string]>(FAMILIES[1].tricks[0]);
  return (
    <>
      <h2>All 32 tricks</h2><p className="soft">Pick one to see how it works. Each is tried with all five goals.</p>
      <div className="grid-tricks">{FAMILIES.map((f) => <div key={f.name}><h3>{f.name}</h3>{f.tricks.map((k) => <button key={k[0]} type="button" aria-pressed={t[0] === k[0]} onClick={() => set(k)}>{k[0]}</button>)}</div>)}</div>
      <p className="trick-say" aria-live="polite">{t[1]}<span>Tried with: {GOALS.map((g) => g.toLowerCase()).join(', ')}.</span></p>
    </>
  );
}

export function Gallery({ slug }: { slug: string }) {
  if (slug === 'somnix-ai') return <Stages />;
  if (slug === 'eeg-pipeline') return <Night />;
  if (slug === 'chatbot-qa-harness') return <><Replay /><Answers /></>;
  return <Tricks />;
}
