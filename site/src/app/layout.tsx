import type { Metadata, Viewport } from 'next';
import './globals.css';
import { fonts } from './fonts';
import { GITHUB, LINKEDIN, NAME, SITE } from '@/lib/site';
import { MotionProvider } from '@/lib/motion';
import { Navbar } from '@/components/layout/Navbar';
import { Cursor } from '@/components/layout/Cursor';

const title = `${NAME}, AI/ML developer and founder of SomniX AI`;
const description = 'I build neural networks that read brain waves, and I test chatbots before customers do. AI/ML developer from Gandhinagar, India.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: `%s | ${NAME}` },
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: NAME, title, description, images: [{ url: '/img/og.png', width: 1200, height: 630, alt: `${NAME}. The brain talks all night. I build AI that listens.` }] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#101010' };

const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: NAME, jobTitle: 'AI/ML developer', url: SITE, image: `${SITE}/img/portrait-1480.webp`,
  knowsLanguage: ['en', 'gu', 'hi'],
  address: { '@type': 'PostalAddress', addressLocality: 'Gandhinagar', addressRegion: 'Gujarat', addressCountry: 'IN' },
  sameAs: [LINKEDIN, GITHUB],
};
// decides before first paint whether the opening plays (once per visit, never with reduced motion)
const boot = `(function(){var d=document.documentElement,m;try{m=localStorage.getItem('motion')}catch(e){}var s=m?m==='off':matchMedia('(prefers-reduced-motion: reduce)').matches;d.classList.add('js');if(s){d.classList.add('still')}else{var f=1;try{f=!sessionStorage.getItem('seen');sessionStorage.setItem('seen','1')}catch(e){}if(f&&location.pathname==='/'&&!location.hash)d.classList.add('intro-on')}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <MotionProvider>
          <Navbar />
          {children}
          <Cursor />
        </MotionProvider>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
