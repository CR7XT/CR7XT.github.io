'use client';
import { useRef, type ReactNode } from 'react';
import { gsap, SplitText } from '@/lib/gsap';
import { useScene } from '@/lib/motion';

type Line = { t: ReactNode; in?: string };
/** An oversized statement. Each line is placed by hand and comes in from its own side. */
export function Punch({ lines, label, as: Tag = 'h2', className = '' }: { lines: Line[]; label: string; as?: 'h1' | 'h2'; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useScene(ref, () => {
    const rows = gsap.utils.toArray<HTMLElement>('.pl', ref.current);
    rows.forEach((row, i) => {
      const s = new SplitText(row, { type: 'words,chars', mask: 'chars', aria: 'none' });
      const from = [{ yPercent: 105 }, { yPercent: -105 }, { xPercent: 110 }][i % 3];
      gsap.from(s.chars, { ...from, duration: 0.8, ease: 'expo.out', stagger: 0.016, scrollTrigger: { trigger: row, start: 'top 88%', once: true } });
    });
  });
  return (
    <Tag ref={ref} className={`punch ${className}`} aria-label={label}>
      {lines.map((l, i) => <span key={i} aria-hidden="true" className={`pl ${l.in ?? ''}`}>{l.t}</span>)}
    </Tag>
  );
}
