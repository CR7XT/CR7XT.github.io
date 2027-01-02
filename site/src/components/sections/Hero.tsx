'use client';
import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap, SplitText } from '@/lib/gsap';
import { useScene } from '@/lib/motion';
import { Magnetic } from '@/components/animations/Magnetic';
import { wavePath } from '@/lib/sleep';

// one wave that repeats every 1600 units, so CSS can slide it without drawing again
const LOOP = (2 * Math.PI) / 1600;
const trace = wavePath((a) => 0.2 * Math.sin(a * 21) + 0.1 * Math.sin(a * 47 + 1) + 0.62 * Math.exp(-Math.pow((((a * 3) / (2 * Math.PI)) % 1 - 0.5) * 7, 2)) * Math.sin(a * 90), 3200, 60, 52, 1 / LOOP, 4);

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, () => {
    const root = document.documentElement, el = ref.current!;
    const first = root.classList.contains('intro-on');
    const chars = new SplitText('.hero h1 .pl', { type: 'chars', mask: 'chars', aria: 'none' }).chars;
    gsap.set('.hero [data-in]', { visibility: 'visible' });

    const tl = gsap.timeline();
    if (first) {
      tl.fromTo('.intro p', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.55, ease: 'steps(18)' })
        .to('.intro', { autoAlpha: 0, duration: 0.25, onComplete: () => root.classList.remove('intro-on') }, '+=.4');
    }
    tl.addLabel('up')
      .fromTo('.sun', { yPercent: 70, scale: 0.6 }, { yPercent: 0, scale: 1, duration: 1.3, ease: 'expo.out' }, 'up')
      .fromTo('.face', { clipPath: 'inset(100% 0 0 0)', yPercent: 8 }, { clipPath: 'inset(0% 0 0 0)', yPercent: 0, duration: 1.1, ease: 'expo.out', clearProps: 'clipPath' }, 'up+=.15')
      .from(chars, { yPercent: 110, duration: 0.85, ease: 'expo.out', stagger: 0.014 }, 'up+=.2')
      .from('.hero-foot > *, .hero .hi', { y: 24, autoAlpha: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07 }, 'up+=.75');

    // any sign of impatience skips the opening
    const skip = () => { if (tl.time() < (tl.labels.up ?? 0)) tl.seek('up', false); root.classList.remove('intro-on'); gsap.set('.intro', { autoAlpha: 0 }); };
    const on = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
    if (first) on.forEach((n) => addEventListener(n, skip, { once: true, passive: true }));

    // leaving: the lines drift apart while the sun goes down behind you
    const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true };
    gsap.timeline({ scrollTrigger: st, defaults: { ease: 'none' } })
      .to('.hero .l1', { xPercent: -14 }, 0).to('.hero .l2', { xPercent: 10 }, 0).to('.hero .l3', { xPercent: -6 }, 0).to('.hero .l4', { xPercent: 16 }, 0)
      .to('.stage-set', { yPercent: 22 }, 0);

    let off = () => {};
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const q = (s: string, p: string, d: number) => gsap.quickTo(s, p, { duration: d, ease: 'power3' });
      const sx = q('.sun-in', 'x', 1.1), sy = q('.sun-in', 'y', 1.1), fx = q('.face-in', 'x', 0.8), fy = q('.face-in', 'y', 0.8);
      const move = (e: PointerEvent) => { const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; sx(x * 46); sy(y * 30); fx(x * -26); fy(y * -12); };
      el.addEventListener('pointermove', move, { passive: true });
      off = () => el.removeEventListener('pointermove', move);
    }
    const io = new IntersectionObserver(([e]) => el.classList.toggle('asleep', !e.isIntersecting));
    io.observe(el);
    return () => { off(); io.disconnect(); on.forEach((n) => removeEventListener(n, skip)); };
  });

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="intro" aria-hidden="true"><p>11:00 pm. Lights out.</p><span>Click or scroll to skip</span></div>
      <div className="stage-set">
        <div className="sun" data-in><i className="sun-in" /></div>
        <svg className="trace" viewBox="0 0 3200 120" preserveAspectRatio="none" aria-hidden="true"><path d={trace} /></svg>
        <div className="face" data-in><div className="face-in">
          <img src="/img/cutout-1600.webp" srcSet="/img/cutout-800.webp 800w, /img/cutout-1600.webp 1600w" sizes="(max-width: 820px) 120vw, 62vw" width={1600} height={1348} alt="Black and white portrait of Pruthviraj Chaudhari" fetchPriority="high" />
        </div></div>
      </div>
      <p className="hi" data-in><span>Hi, I&rsquo;m Pruthviraj Chaudhari</span></p>
      <h1 className="punch" data-in aria-label="The brain talks all night. I build AI that listens.">
        <span className="pl l1" aria-hidden="true">The brain talks</span>
        <span className="pl l2" aria-hidden="true">all night.</span>
        <span className="pl l3" aria-hidden="true">I build AI</span>
        <span className="pl l4" aria-hidden="true">that listens.</span>
      </h1>
      <div className="hero-foot" data-in>
        <p>I&rsquo;m an AI developer from Gandhinagar, India, and the founder of SomniX AI. I teach computers to understand sleep.</p>
        <Magnetic><a className="btn" href="#demos">Try the demos</a></Magnetic>
        <a className="under" href="#work">See my work</a>
        <p className="open">Open to AI/ML and Python roles</p>
        <a className="down" href="#about"><ArrowDown size={18} aria-hidden="true" />Scroll into the night</a>
      </div>
    </section>
  );
}
