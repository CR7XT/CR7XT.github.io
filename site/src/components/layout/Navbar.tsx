'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useMotion } from '@/lib/motion';
import { clockAt, NIGHT_PATH } from '@/lib/sleep';
import { RESUME } from '@/lib/site';
import { TLink } from '@/components/animations/TLink';

const LINKS = [['about', 'About'], ['work', 'Work'], ['demos', 'Demos'], ['experiments', 'Experiments'], ['contact', 'Contact']] as const;
const SCENES = [['top', 'Opening'], ['about', 'The person'], ['mindset', 'The mindset'], ['work', 'Selected work'], ['demos', 'Demos to try'], ['engine', 'The engine room'], ['experiments', 'Experiments'], ['contact', 'Morning']] as const;

export function Navbar() {
  const path = usePathname(), home = path === '/';
  const { still } = useMotion();
  const [open, setOpen] = useState(false), [dawn, setDawn] = useState(false), [solid, setSolid] = useState(false), [now, setNow] = useState('top');
  const clock = useRef<HTMLSpanElement>(null), line = useRef<SVGPathElement>(null), menu = useRef<HTMLDivElement>(null), burger = useRef<HTMLButtonElement>(null);

  // the page is one night: scrolling moves the clock from 11 pm to 7 am
  useEffect(() => {
    if (still === undefined) return;
    let text = '';
    const draw = (k: number, y: number) => {
      const t = clockAt(k);
      if (clock.current && t !== text) { text = t; clock.current.textContent = t; }
      line.current?.style.setProperty('stroke-dashoffset', String(1 - k));
      setSolid(y > 60);
      const end = document.getElementById('contact');
      setDawn(!!end && end.getBoundingClientRect().top < 30);
    };
    const t = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => draw(s.progress, s.scroll()), onRefresh: (s) => draw(s.progress, s.scroll()) });
    return () => t.kill();
  }, [path, still]);

  // which scene is on screen
  useEffect(() => {
    if (!home) { setNow(''); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setNow(e.target.id)), { rootMargin: '-50% 0px -50% 0px' });
    SCENES.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [home, path]);

  useEffect(() => {
    document.body.classList.toggle('lock', open);
    if (!open) return;
    if (still === false) gsap.fromTo('.menu a', { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'expo.out', stagger: 0.05, delay: 0.15 });
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); burger.current?.focus(); } };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open, still]);

  const items = LINKS.map(([id, t]) => home
    ? <a key={id} href={`#${id}`} aria-current={now === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t}</a>
    : <TLink key={id} href={`/#${id}`} onClick={() => setOpen(false)}>{t}</TLink>);

  return (
    <>
      <header className={`nav ${solid || !home ? 'solid' : ''} ${dawn ? 'dawn' : ''} ${open ? 'opened' : ''}`}>
        {home ? <a className="brand" href="#top" onClick={() => setOpen(false)}>Pruthviraj Chaudhari</a> : <TLink className="brand" href="/">Pruthviraj Chaudhari</TLink>}
        <div className="nightclock" title="The page is one night. Scroll to reach the morning.">
          <span ref={clock}>11:00 pm</span>
          <svg viewBox="-10 10 1020 280" preserveAspectRatio="none" aria-hidden="true"><path d={NIGHT_PATH} /><path ref={line} className="done" d={NIGHT_PATH} pathLength={1} /></svg>
        </div>
        <nav className="links" aria-label="Main">{items}<a className="cv" href={RESUME} target="_blank" rel="noopener">Resume</a></nav>
        <button ref={burger} className="burger" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>{open ? 'Close' : 'Menu'}</button>
      </header>
      <div ref={menu} id="menu" className={`menu ${open ? 'open' : ''}`}>
        <nav aria-label="Menu">{items.map((it, i) => <span key={i}>{it}</span>)}<span><a href={RESUME} target="_blank" rel="noopener">Resume</a></span></nav>
      </div>
      {home && (
        <nav className={`rail ${dawn ? 'dawn' : ''} ${now === 'work' ? 'away' : ''}`} aria-label="Scenes">
          {SCENES.map(([id, t]) => <a key={id} href={`#${id}`} aria-current={now === id ? 'true' : undefined}><span>{t}</span></a>)}
        </nav>
      )}
    </>
  );
}
