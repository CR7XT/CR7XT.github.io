'use client';
import { useRef } from 'react';
import { gsap, SplitText } from '@/lib/gsap';
import { useScene } from '@/lib/motion';
import { Punch } from '@/components/animations/Punch';
import { EXPERIENCE } from '@/data/experience';

export function Introduction() {
  const ref = useRef<HTMLElement>(null);
  useScene(ref, () => {
    gsap.fromTo('.room', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.out', clearProps: 'clipPath', scrollTrigger: { trigger: '.room', start: 'top 80%', once: true } });
    gsap.fromTo('.room img', { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: 'none', scrollTrigger: { trigger: '.room', start: 'top bottom', end: 'bottom top', scrub: true } });
    const words = new SplitText('.lit', { type: 'words', aria: 'none' }).words;
    gsap.fromTo(words, { opacity: 0.18 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: '.lit', start: 'top 82%', end: 'bottom 52%', scrub: true } });
    gsap.from('.arrow path', { strokeDashoffset: 1, duration: 0.7, stagger: 0.35, ease: 'power2.inOut', scrollTrigger: { trigger: '.room', start: 'top 35%', once: true } });
    gsap.from('.past li', { '--draw': 0, duration: 0.9, ease: 'power3.inOut', stagger: 0.12, scrollTrigger: { trigger: '.past', start: 'top 80%', once: true } });
  });
  return (
    <section className="scene intro-scene" id="about" ref={ref}>
      <p className="mark">Scene 2</p>
      <Punch label="I like messy signals and hard questions." lines={[{ t: 'I like messy signals' }, { t: <>and <em>hard questions.</em></> }]} />
      <div className="meet">
        <figure className="room">
          <img src="/img/portrait-1480.webp" srcSet="/img/portrait-760.webp 760w, /img/portrait-1480.webp 1480w" sizes="(max-width: 820px) 92vw, 42vw" width={1480} height={1800} loading="lazy" alt="Pruthviraj Chaudhari in an office, looking at the camera" />
        </figure>
        <div className="words">
          <p className="scrawl s1"><svg className="arrow" viewBox="0 0 90 50" aria-hidden="true"><path pathLength={1} d="M86 8C60 44 30 42 8 26" /><path pathLength={1} d="M22 20L7 26l9 14" /></svg>
            that&rsquo;s me
        </p>
          <p className="lit">Most of my time goes into SomniX AI, my project that works out which stage of sleep you are in from your brain waves. I also test chatbots: what they get wrong, what they leak, and which fixes really work.</p>
          <p className="soft">I studied computer applications and finished in 2024. Since then I have spent my time with two kinds of signals: what a brain says at night, and what an AI says when you push it a little.</p>
          <p className="scrawl s2">I care most about where the AI is wrong.</p>
        </div>
      </div>
      <ol className="past" aria-label="How I got here">
        {EXPERIENCE.map((e) => <li key={e.what}><span>{e.when}</span><h3>{e.what}</h3><p>{e.text}</p></li>)}
      </ol>
    </section>
  );
}
