'use client';
import Link from 'next/link';
import type { ComponentProps } from 'react';
import { useMotion } from '@/lib/motion';

/** A link between pages. The orange sun opens from where you clicked. */
export function TLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string; 'data-cursor'?: string }) {
  const { go } = useMotion();
  return (
    <Link href={href} {...rest} onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      const r = e.currentTarget.getBoundingClientRect();
      const key = e.clientX === 0 && e.clientY === 0;
      go(href, key ? r.left + r.width / 2 : e.clientX, key ? r.top + r.height / 2 : e.clientY);
    }} />
  );
}
