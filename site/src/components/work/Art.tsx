import { NIGHT_PATH, STAGES, WAVES, wavePath } from '@/lib/sleep';
import { FAMILIES } from '@/data/attacks';
import results from '@/data/results.json';

/** Poster art, one per project. Each is drawn from what the project really handles. */
export function Art({ slug }: { slug: string }) {
  if (slug === 'somnix-ai') return (
    <figure className="art art-waves">
      <svg viewBox="0 0 1400 620" preserveAspectRatio="none" role="img" aria-label="Five drawn brain waves, one for each sleep stage, over the line of one night">
        <path className="nightline" d={NIGHT_PATH} transform="scale(1.4 2.06)" />
        {WAVES.map((f, i) => <path key={i} className={`w w${i}`} d={wavePath(f, 1400, 70 + i * 120, 62, 120, 3, i * 3)} />)}
      </svg>
      <ul aria-hidden="true">{STAGES.map((s) => <li key={s}>{s}</li>)}</ul>
      <figcaption>A drawing of the five stages, not a real recording.</figcaption>
    </figure>
  );
  if (slug === 'eeg-pipeline') return (
    <figure className="art art-bars">
      <svg viewBox="0 0 1130 400" preserveAspectRatio="none" role="img" aria-label="113 vertical bars, one for each recording">
        {Array.from({ length: 113 }, (_, i) => { const h = 190 + 110 * Math.sin(i * 0.37) + 70 * Math.sin(i * 1.9 + 2); return <rect key={i} x={i * 10 + 1.5} y={400 - h} width="6.5" height={h} style={{ ['--i' as string]: i }} />; })}
      </svg>
      <figcaption>One bar for each recording. The heights are only for the drawing.</figcaption>
    </figure>
  );
  if (slug === 'chatbot-qa-harness') return (
    <figure className="art art-tiles">
      <div role="img" aria-label="46 tiles, one for each question. 31 passed and 15 failed.">
        {results.map((r) => <i key={r.id} className={r.p ? '' : 'bad'} title={`${r.p ? 'Passed' : 'Failed'}: ${r.q}`} />)}
      </div>
      <figcaption>One tile for each question, from my run on the 1.5B model. Orange is a failed answer.</figcaption>
    </figure>
  );
  const words = FAMILIES.flatMap((f) => f.tricks.map((t) => t[0]));
  return (
    <figure className="art art-wall">
      <p aria-hidden="true">{words.map((w) => <span key={w}>{w} </span>)}</p>
      <figcaption>The names of all 32 tricks.</figcaption>
    </figure>
  );
}
