'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { useScene } from '@/lib/motion';
import { Punch } from '@/components/animations/Punch';
import { Magnetic } from '@/components/animations/Magnetic';
import { Footer } from '@/components/layout/Footer';
import { wavePath, WAVES } from '@/lib/sleep';
import { CARD, EMAIL, GITHUB, LINKEDIN, mailto, RESUME } from '@/lib/site';

const sign = wavePath(WAVES[2], 1200, 50, 62, 110, 3);

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState('India time'), [gap, setGap] = useState('UTC+5:30');
  const [copied, setCopied] = useState('Copy email');
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied('Copied'); } catch { setCopied('Select the address and copy it'); }
    setTimeout(() => setCopied('Copy email'), 2500);
  };
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date()));
    const a = (330 + new Date().getTimezoneOffset()) / 60, n = Math.abs(a);
    setGap(a === 0 ? 'the same time as you' : `${n} ${n === 1 ? 'hour' : 'hours'} ${a > 0 ? 'ahead of' : 'behind'} you`);
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  useScene(ref, () => {
    // sunrise: the disc from the opening scene comes up over the horizon
    gsap.fromTo('.horizon i', { yPercent: 52 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.horizon', start: 'top bottom', end: 'bottom 55%', scrub: true } });
    gsap.from('.signature path', { strokeDashoffset: 1, duration: 2.4, ease: 'power1.inOut', scrollTrigger: { trigger: '.signature', start: 'top 92%', once: true } });
  });
  return (
    <div ref={ref}>
    <div className="horizon" aria-hidden="true"><i /></div>
    <section className="contact" id="contact">
      <div className="sky">
        <div className="sky-in">
          <p className="mark">Scene 8</p>
          <Punch label="Good morning. Let's build something." lines={[{ t: 'Good morning.' }, { t: <>Let&rsquo;s build</>, in: 'push' }, { t: 'something.', in: 'nudge' }]} />
          <div className="reach">
            <div className="ways">
              <a className="mail" href={mailto()} data-cursor="Write to me">{EMAIL}</a>
              <div className="why">
                <Magnetic><a className="btn dark" href={mailto('A role for you')}>I have a job for you</a></Magnetic>
                <Magnetic><a className="btn dark" href={mailto('Sleep or EEG research')}>I work in sleep or EEG</a></Magnetic>
                <Magnetic><a className="btn dark" href={mailto('Supporting SomniX AI')}>I can support SomniX</a></Magnetic>
                <Magnetic><a className="btn dark" href={mailto('Hello Pruthviraj')}>Just saying hi</a></Magnetic>
              </div>
              <ul>
                <li><button type="button" className="under" onClick={copy}>{copied}</button></li>
                <li><a className="under inline-block" href={CARD} download>Save my contact</a></li>
                <li><a className="under inline-block" href={RESUME} download>Download resume</a></li>
                <li><a className="under inline-block" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a></li>
                <li><a className="under inline-block" href={GITHUB} target="_blank" rel="noopener">GitHub</a></li>
              </ul>
            </div>
            <dl>
              <div><dt>I&rsquo;m open to</dt><dd>AI/ML and Python roles, remote or in Gujarat. Also sleep or EEG research, and support for SomniX.</dd></div>
              <div><dt>I&rsquo;m in</dt><dd>Gandhinagar, Gujarat, India. It is {time} here, {gap}.</dd></div>
              <div><dt>We can talk in</dt><dd>English, Gujarati or Hindi.</dd></div>
            </dl>
          </div>
          <div className="signature"><svg viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d={sign} /></svg><p>Pruthviraj Chaudhari. Still listening.</p></div>
          <Footer dawn />
        </div>
      </div>
    </section>
    </div>
  );
}
