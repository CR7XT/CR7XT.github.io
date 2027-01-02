'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type RefObject } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, useGSAP } from './gsap';

type Motion = {
  /** undefined until the browser has told us; true means keep everything still */
  still: boolean | undefined;
  toggle: () => void;
  go: (href: string, x: number, y: number) => void;
};
const Ctx = createContext<Motion>({ still: undefined, toggle: () => {}, go: () => {} });
export const useMotion = () => useContext(Ctx);

/** Run GSAP code for one section. Cleans up by itself, and never runs when motion is off. */
export function useScene(scope: RefObject<HTMLElement | null>, run: () => void | (() => void)) {
  const { still } = useMotion();
  useGSAP(() => { if (still === false) return run(); }, { scope, dependencies: [still], revertOnUpdate: true });
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [still, setStill] = useState<boolean>();
  const router = useRouter(), path = usePathname();
  const sun = useRef<HTMLDivElement>(null), lenis = useRef<Lenis | null>(null), moving = useRef(false);

  useEffect(() => {
    const q = matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => { const s = localStorage.getItem('motion'); setStill(s ? s === 'off' : q.matches); };
    read(); q.addEventListener('change', read);
    return () => q.removeEventListener('change', read);
  }, []);
  const toggle = useCallback(() => setStill((s) => { localStorage.setItem('motion', s ? 'on' : 'off'); return !s; }), []);
  useEffect(() => { if (still !== undefined) document.documentElement.classList.toggle('still', still); }, [still]);

  // smooth wheel scrolling, driven by the same clock as GSAP
  useEffect(() => {
    if (still !== false) return;
    const l = new Lenis({ lerp: 0.24, anchors: true });
    lenis.current = l;
    const tick = (t: number) => l.raf(t * 1000);
    l.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, [still]);

  const jump = useCallback((to: number | HTMLElement) => {
    if (lenis.current) { lenis.current.resize(); lenis.current.scrollTo(to, { immediate: true, force: true }); }
    else if (typeof to === 'number') scrollTo(0, to); else to.scrollIntoView();
  }, []);

  // after a page change: settle the scroll position, then open the curtain
  useEffect(() => {
    if (still === undefined) return;
    let off = false;
    const settle = () => {
      if (off) return;
      ScrollTrigger.refresh();
      const el = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      if (el) jump(el); else if (moving.current) jump(0);
      if (moving.current && sun.current) {
        moving.current = false;
        gsap.to(sun.current, { clipPath: 'circle(0% at 50% 0%)', duration: 0.7, ease: 'power3.inOut', onComplete: () => { gsap.set(sun.current, { visibility: 'hidden' }); } });
      }
    };
    document.fonts.ready.then(() => requestAnimationFrame(settle));
    return () => { off = true; };
  }, [path, still, jump]);

  const go = useCallback((href: string, x: number, y: number) => {
    if (still !== false || !sun.current || moving.current) { if (!moving.current) router.push(href); return; }
    moving.current = true;
    const at = `${x}px ${y}px`;
    gsap.fromTo(sun.current, { visibility: 'visible', clipPath: `circle(0% at ${at})` }, {
      clipPath: `circle(150% at ${at})`, duration: 0.6, ease: 'power3.in', onComplete: () => router.push(href),
    });
  }, [router, still]);

  return (
    <Ctx.Provider value={{ still, toggle, go }}>
      {children}
      <div ref={sun} className="curtain" aria-hidden="true" />
    </Ctx.Provider>
  );
}
