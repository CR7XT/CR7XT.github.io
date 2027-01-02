// Made-up signals shaped like each sleep stage. Drawings, never real recordings.
export const STAGES = ['Wake', 'N1', 'N2', 'N3', 'REM'] as const;
export const WAVES: ((t: number) => number)[] = [
  (t) => 0.16 * Math.sin(t * 31) + 0.12 * Math.sin(t * 47 + 1) + 0.07 * Math.sin(t * 83),
  (t) => 0.24 * Math.sin(t * 17) + 0.1 * Math.sin(t * 29 + 2),
  (t) => 0.2 * Math.sin(t * 13) + 0.55 * Math.exp(-Math.pow(((((t % 2.4) + 2.4) % 2.4) - 1.2) * 4, 2)) * Math.sin(t * 52),
  (t) => 0.78 * Math.sin(t * 4.6) + 0.16 * Math.sin(t * 9.7 + 1),
  (t) => 0.2 * Math.sin(t * 20) + 0.13 * Math.sin(t * 33 + 1) * Math.sin(t * 2.2),
];
export const SAY = [
  'Awake. Small, quick, busy waves.',
  'Just drifting off. The waves begin to slow down.',
  'Light sleep. Short bursts called spindles show up.',
  'Deep sleep. Big, slow waves.',
  'The stage most linked to vivid dreams. The waves look a lot like being awake.',
];

/** One wave as an SVG path. */
export function wavePath(f: (t: number) => number, w: number, mid: number, amp: number, span = 130, step = 3, from = 0) {
  let d = '';
  for (let x = 0; x <= w; x += step) d += `${x ? 'L' : 'M'}${x} ${(mid + f(from + x / span) * amp).toFixed(1)}`;
  return d;
}

// A simplified typical night, 11 pm to 7 am.
const LEVEL: Record<string, number> = { Wake: 30, REM: 90, N1: 150, N2: 210, N3: 270 };
const PLAN: [string, number][] = [['Wake', 2], ['N1', 2], ['N2', 5], ['N3', 11], ['N2', 4], ['REM', 2], ['N2', 7], ['N3', 8], ['N2', 5], ['REM', 5], ['N1', 1], ['N2', 11], ['N3', 3], ['N2', 5], ['REM', 8], ['Wake', 1], ['N1', 1], ['N2', 8], ['REM', 9], ['Wake', 2]];
const total = PLAN.reduce((a, p) => a + p[1], 0);
export type NightPoint = { x: number; y: number; stage: string };
export const NIGHT: NightPoint[] = (() => {
  const pts: NightPoint[] = [];
  let x = 0;
  for (const [stage, d] of PLAN) {
    pts.push({ x, y: LEVEL[stage], stage });
    x += (d / total) * 1000;
    pts.push({ x, y: LEVEL[stage], stage });
  }
  return pts;
})();
const join = (p: { x: number; y: number }[]) => 'M' + p.map((q) => `${q.x.toFixed(1)} ${q.y}`).join('L');
export const NIGHT_PATH = join(NIGHT);
/** The night up to k (0 to 1): the line so far, where it ends and the stage there. */
export function nightAt(k: number) {
  const x = Math.max(0, Math.min(1, k)) * 1000;
  let i = 1;
  while (i < NIGHT.length - 1 && NIGHT[i].x < x) i++;
  return { d: join([...NIGHT.slice(0, i).filter((p) => p.x <= x), { x, y: NIGHT[i].y }]), y: NIGHT[i].y, stage: NIGHT[i].stage };
}
export function clockAt(k: number) {
  const m = Math.round(Math.max(0, Math.min(1, k)) * 96) * 5;
  const h = (23 + Math.floor(m / 60)) % 24;
  return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
}
export const TELL: Record<string, string> = {
  Wake: 'Awake. Short wake-ups in the night are normal.',
  REM: 'REM. Vivid dreams are most common here, and these periods get longer toward morning.',
  N1: 'N1. Drifting off, easy to wake.',
  N2: 'N2. Light sleep. Most of the night is spent here.',
  N3: 'N3. Deep sleep, mostly in the first half of the night.',
};
