'use client';
import { useRef } from 'react';
import { gsap, SplitText } from '@/lib/gsap';
import { useScene } from '@/lib/motion';
import type { Project } from '@/data/projects';
import { Art } from './Art';

export function Cover({ p }: { p: Project }) {
  const ref = useRef<HTMLElement>(null);
  useScene(ref, () => {
    const chars = new SplitText('.story-cover h1 span', { type: 'chars', mask: 'chars', aria: 'none' }).chars;
    gsap.from(chars, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.02, delay: 0.25 });
    gsap.fromTo('.story-cover .art', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'expo.inOut', delay: 0.2 });
    gsap.to('.story-cover h1 span', { xPercent: (i) => (i % 2 ? 12 : -8), ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } });
  });
  return (
    <header id="top" ref={ref} className={`story-cover p-${p.slug} ${p.poster.join('').length > 14 ? 'long' : ''}`}>
      <Art slug={p.slug} />
      <h1 aria-label={p.name}>{p.poster.map((l) => <span key={l} aria-hidden="true">{l}</span>)}</h1>
      <div className="story-facts">
        <p>{p.line}</p>
        <dl><dt>{p.category}</dt><dd>{p.years}</dd></dl>
        <dl><dt>Made with</dt><dd>{p.tech.join(', ')}</dd></dl>
      </div>
    </header>
  );
}
