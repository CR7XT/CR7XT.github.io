'use client';
import { useRef, type ReactNode } from 'react';
import { gsap } from '@/lib/gsap';
import { useScene } from '@/lib/motion';

/** Leans toward the mouse while it is close. Mouse only. */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useScene(ref, () => {
    const el = ref.current;
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    let r: DOMRect;
    const enter = () => { r = el.getBoundingClientRect(); };
    const move = (e: PointerEvent) => { if (r) { x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.35); } };
    const leave = () => { x(0); y(0); };
    el.addEventListener('pointerenter', enter); el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointerenter', enter); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  });
  return <span ref={ref} className="inline-block">{children}</span>;
}
