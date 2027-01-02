'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useScene } from '@/lib/motion';
import { Punch } from '@/components/animations/Punch';
import { TLink } from '@/components/animations/TLink';
import { Art } from '@/components/work/Art';
import { PROJECTS } from '@/data/projects';

export function SelectedWork() {
  const ref = useRef<HTMLElement>(null);
  useScene(ref, () => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1000px) and (min-height: 620px)', () => {
      const reel = ref.current!.querySelector<HTMLElement>('.reel')!, view = ref.current!.querySelector<HTMLElement>('.view')!;
      view.classList.add('pinned');
      const room = () => reel.scrollWidth - innerWidth;
      const SPEED = 0.6; // scroll needed for each pixel of sideways travel
      const slide = gsap.to(reel, { x: () => -room(), ease: 'none', scrollTrigger: { trigger: view, start: 'top top', end: () => '+=' + room() * SPEED, pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1 } });
      // keyboard: bring a focused poster into view
      const focus = (e: FocusEvent) => {
        const p = (e.target as HTMLElement).closest<HTMLElement>('.poster');
        view.scrollLeft = 0; reel.scrollLeft = 0;
        if (!p || !(e.target as HTMLElement).matches(':focus-visible')) return;
        const st = slide.scrollTrigger!;
        scrollTo(0, st.start + Math.min(room(), p.offsetLeft) * SPEED);
      };
      view.addEventListener('focusin', focus);
      return () => { view.removeEventListener('focusin', focus); view.classList.remove('pinned'); };
    });
    ScrollTrigger.sort();
    return () => mm.revert();
  });
  return (
    <section className="work" id="work" ref={ref}>
      <div className="view">
        <div className="reel">
          <div className="reel-head">
            <p className="mark">Scene 4</p>
            <Punch label="What I built, and what broke." lines={[{ t: 'What I built,' }, { t: <em>and what broke.</em>, in: 'nudge' }]} />
            <p className="soft">Four real projects. Each page tells you what went wrong too.</p>
          </div>
          {PROJECTS.map((p, i) => (
            <article key={p.slug} className={`poster p-${p.slug}`}>
              <h3 className="ptitle" aria-label={p.name}>{p.poster.map((l) => <span key={l} aria-hidden="true">{l}</span>)}</h3>
              <Art slug={p.slug} />
              <div className="pinfo">
                <p className="pcat">{i + 1} of {PROJECTS.length}. {p.category}</p>
                <p className="pname">{p.name}</p>
                <p className="pline">{p.line}</p>
                <dl><div><dt>My part</dt><dd>{p.role}</dd></div><div><dt>Made with</dt><dd>{p.tech.join(', ')}</dd></div></dl>
                <div className="plinks">
                  <TLink className="btn" href={`/work/${p.slug}/`} data-cursor="Open">Read the story<span className="sr"> of {p.name}</span></TLink>
                  {p.links[0].href.startsWith('http') && <a className="under" href={p.links[0].href} target="_blank" rel="noopener">{p.links[0].label}</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
