'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  // phones resize the window when the address bar hides; do not rebuild the page for that
  ScrollTrigger.config({ ignoreMobileResize: true });
}
export { gsap, ScrollTrigger, SplitText, useGSAP };
