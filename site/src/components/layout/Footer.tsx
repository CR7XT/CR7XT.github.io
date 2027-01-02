'use client';
import { useMotion } from '@/lib/motion';
import { GITHUB } from '@/lib/site';

export function Footer({ dawn = false }: { dawn?: boolean }) {
  const { still, toggle } = useMotion();
  return (
    <footer className={`foot ${dawn ? 'dawn' : ''}`}>
      <span>Pruthviraj Chaudhari, Gandhinagar, India</span>
      <a href={`${GITHUB}/cr7xt.github.io`} target="_blank" rel="noopener">This site is open source, built with AI help</a>
      <button type="button" onClick={toggle} aria-pressed={!!still}>{still ? 'Turn animations on' : 'Turn animations off'}</button>
      <a href="#top">Back to 11 pm</a>
    </footer>
  );
}
