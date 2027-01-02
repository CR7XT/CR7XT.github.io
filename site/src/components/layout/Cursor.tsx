'use client';
import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useScene } from '@/lib/motion';

/** A dot that sits exactly on the pointer, and a label that follows it. Mouse only. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useScene(ref, () => {
    const el = ref.current;
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const dot = el.children[0] as HTMLElement, tag = el.children[1] as HTMLElement;
    const dx = gsap.quickSetter(dot, 'x', 'px'), dy = gsap.quickSetter(dot, 'y', 'px');
    const tx = gsap.quickTo(tag, 'x', { duration: 0.35, ease: 'power3' }), ty = gsap.quickTo(tag, 'y', { duration: 0.35, ease: 'power3' });
    const root = document.documentElement;
    let was: Element | null = null;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      root.classList.add('has-cursor');
      dx(e.clientX); dy(e.clientY); tx(e.clientX); ty(e.clientY);
      const t = (e.target as Element).closest?.('[data-cursor],a,button,select,summary') ?? null;
      if (t === was) return;
      was = t;
      const label = t?.getAttribute('data-cursor');
      el.dataset.mode = label ? 'label' : t ? 'link' : '';
      if (label) tag.textContent = label;
    };
    const out = () => root.classList.remove('has-cursor');
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', out);
    return () => { removeEventListener('pointermove', move); document.removeEventListener('pointerleave', out); out(); };
  });
  return <div ref={ref} className="cursor" aria-hidden="true"><i /><b /></div>;
}
