'use client';
import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useScene } from '@/lib/motion';
import { Punch } from '@/components/animations/Punch';
import { clockAt, nightAt, NIGHT_PATH, TELL } from '@/lib/sleep';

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
    gsap.utils.toArray<HTMLElement>('.hello b').forEach((b, i) => gsap.fromTo(b, { xPercent: [4, 0, 6][i] }, { xPercent: [0, -8, 0][i], ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: true } }));
  });
  return (
    <section className="scene play" id="experiments" ref={ref}>
      <p className="mark">Scene 7</p>
      <Punch label="My curiosity doesn't sleep either." lines={[{ t: 'My curiosity' }, { t: <>doesn&rsquo;t <em>sleep</em></>, in: 'push' }, { t: 'either.', in: 'nudge' }]} />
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
