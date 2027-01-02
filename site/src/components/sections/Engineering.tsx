'use client';
import { useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { useScene } from '@/lib/motion';
import { Punch } from '@/components/animations/Punch';
import { NODES, SKILLS, WIRES, type NodeId } from '@/data/experience';

const ids = Object.keys(NODES) as NodeId[];
const SLEEP = ids.slice(0, 7), CHAT = ids.slice(7);
const curve = (a: NodeId, b: NodeId) => { const p = NODES[a], q = NODES[b], x1 = p.x + 6, x2 = q.x + 1, m = (x1 + x2) / 2; return `M${x1} ${p.y + 4}C${m} ${p.y + 4} ${m} ${q.y + 4} ${x2} ${q.y + 4}`; };

export function Engineering() {
  const ref = useRef<HTMLElement>(null);
  const [node, setNode] = useState<NodeId>('net'), [skill, setSkill] = useState<number | null>(null);
  const lit = (id: NodeId) => (skill === null ? node === id : SKILLS[skill].at.includes(id));
  const say = skill === null ? NODES[node].say
    : SKILLS[skill].at.length ? `${SKILLS[skill].t}: ${SKILLS[skill].at.map((i) => NODES[i].t.toLowerCase()).join(', ')}.`
    : `${SKILLS[skill].t}: one of my everyday tools for working with data.`;

  useScene(ref, () => {
    gsap.from('.map svg', { clipPath: 'inset(0 100% 0 0)', duration: 1, ease: 'power2.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: '.map', start: 'top 72%', once: true } });
    gsap.from('.map button', { autoAlpha: 0, y: 14, duration: 0.5, ease: 'power3.out', stagger: 0.05, scrollTrigger: { trigger: '.map', start: 'top 72%', once: true } });
    const io = new IntersectionObserver(([e]) => ref.current?.classList.toggle('asleep', !e.isIntersecting));
    io.observe(ref.current!);
    return () => io.disconnect();
  });
  return (
    <section className="scene engine" id="engine" ref={ref}>
      <p className="mark">Scene 6</p>
      <Punch label="Looks asleep. Working hard underneath." lines={[{ t: 'Looks asleep.' }, { t: 'Working hard', in: 'push' }, { t: <em>underneath.</em>, in: 'nudge' }]} />
      <p className="soft lead">Two systems I built. Tap any part to see what it does, or pick a skill to see where I use it.</p>
      <div className="panel">
      <div className={`map ${skill !== null ? 'by-skill' : ''}`}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {WIRES.map(([a, b], i) => <g key={a + b}><path className="wire" d={curve(a, b)} /><path className="pulse" d={curve(a, b)} style={{ animationDelay: `${(i % 7) * 0.45}s` }} /></g>)}
        </svg>
        {[SLEEP, CHAT].map((g, k) => (
          <div key={k} className="track" role="group" aria-label={k ? 'Chatbot testing' : 'Sleep stages'}>
            <p className="tname">{k ? 'How I test a chatbot' : 'How SomniX reads a night'}</p>
            {g.map((id) => <button key={id} type="button" className={lit(id) ? 'lit' : ''} aria-pressed={skill === null && node === id} style={{ ['--x' as string]: NODES[id].x, ['--y' as string]: NODES[id].y }} onClick={() => { setSkill(null); setNode(id); }}>{NODES[id].t}</button>)}
          </div>
        ))}
      </div>
      <p className="say" aria-live="polite">{say}</p>
      <div className="belt" role="group" aria-label="Skills">
        {SKILLS.map((s, i) => <button key={s.t} type="button" aria-pressed={skill === i} onClick={() => setSkill(skill === i ? null : i)}>{s.t}</button>)}
      </div>
      </div>
    </section>
  );
}
