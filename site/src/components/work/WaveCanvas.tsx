'use client';
import { useEffect, useRef } from 'react';
import { useMotion } from '@/lib/motion';
import { WAVES } from '@/lib/sleep';

/** Draws one moving wave at 30 frames a second, and only while it is on screen. */
export function WaveCanvas({ stage, label, color = '#FF5938' }: { stage: number; label: string; color?: string }) {
  const ref = useRef<HTMLCanvasElement>(null), want = useRef(stage), redraw = useRef(() => {});
  const { still } = useMotion();
  useEffect(() => { want.current = stage; redraw.current(); }, [stage]);
  useEffect(() => {
    const cv = ref.current!, c = cv.getContext('2d')!;
    let w = 0, h = 0, seen = false, id = 0, clock = 0, last = 0, a = want.current, b = a, mix = 1;
    const draw = () => {
      if (want.current !== b) { a = b; b = want.current; mix = still === false ? 0 : 1; }
      c.clearRect(0, 0, w, h); c.beginPath(); c.lineWidth = 3; c.strokeStyle = color; c.lineJoin = 'round';
      for (let x = 0; x <= w; x += 2.5) { const t = x / 130 + clock / 1500; const y = h / 2 + (WAVES[a](t) * (1 - mix) + WAVES[b](t) * mix) * h * 0.36; if (x) c.lineTo(x, y); else c.moveTo(x, y); }
      c.stroke();
    };
    redraw.current = draw;
    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); draw(); };
    const loop = (t: number) => { if (t - last > 30) { const dt = Math.min(60, t - last); clock += dt; mix = Math.min(1, mix + dt / 450); last = t; draw(); } id = seen ? requestAnimationFrame(loop) : 0; };
    const ro = new ResizeObserver(size); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting && still === false; if (seen && !id) { last = performance.now(); id = requestAnimationFrame(loop); } });
    io.observe(cv);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(id); };
  }, [still, color]);
  return <canvas ref={ref} role="img" aria-label={label} />;
}
