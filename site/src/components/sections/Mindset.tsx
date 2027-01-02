'use client';
import { useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { useScene } from '@/lib/motion';
import { Punch } from '@/components/animations/Punch';

const ROWS = [
  { t: 'Models', line: 'Networks that find the pattern.', say: 'I design neural networks, train them and check them honestly. Mine look at the shape of a wave over time and across sensors.' },
  { t: 'Data', line: 'Noise in, something useful out.', say: 'Brain recordings are messy. I clean them, pull out the useful parts, and never test a model on a person it has already seen.' },
  { t: 'Testing', line: 'Find what breaks before users do.', say: 'I ask a chatbot tricky questions, try to fool it, check the failures by hand, then fix the prompt and test again.' },
  { t: 'Experiments', line: 'Small tools, made to learn something.', say: 'A game where you read brain waves. A page that plays one night of sleep. If I want to understand it, I build it.' },
];

export function Mindset() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
  useScene(ref, () => {
    const wide = matchMedia('(min-width: 821px)').matches ? 1 : 0.5;
    gsap.utils.toArray<HTMLElement>('.cap .big').forEach((b, i) => {
      const d = (i % 2 ? -1 : 1) * 9 * wide;
      gsap.fromTo(b, { xPercent: d }, { xPercent: -d * 0.35, ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });
  return (
    <section className="scene mind" id="mindset" ref={ref}>
      <p className="mark">Scene 3</p>
      <Punch label="Don't trust the score. Check what broke." lines={[{ t: <>Don&rsquo;t trust</> }, { t: 'the score.', in: 'push' }, { t: <em>Check what broke.</em>, in: 'nudge' }]} />
      <div className="caps">
        {ROWS.map((r, i) => (
          <div key={r.t} className={`cap ${open === i ? 'on' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}>
            <h3><button type="button" aria-expanded={open === i} aria-controls={`cap-${i}`} onClick={() => setOpen(i)}><span className="big">{r.t}</span><span className="small">{r.line}</span></button></h3>
            <div className="fold" id={`cap-${i}`} inert={open !== i}><p>{r.say}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
