import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS } from '@/data/projects';
import { Cover } from '@/components/work/Cover';
import { Gallery } from '@/components/work/Gallery';
import { TLink } from '@/components/animations/TLink';
import { Words } from '@/components/work/Words';
import { Footer } from '@/components/layout/Footer';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params, p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  const url = `/work/${slug}/`;
  return { title: p.name, description: p.seo, alternates: { canonical: url }, openGraph: { type: 'article', url, title: p.name, description: p.seo, images: [{ url: `/img/og-${slug}.png`, width: 1200, height: 630, alt: p.name }] } };
}

export default async function Story({ params }: Props) {
  const { slug } = await params, i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PROJECTS[i], n = PROJECTS.length, prev = PROJECTS[(i + n - 1) % n], next = PROJECTS[(i + 1) % n];
  return (
    <>
      <main id="main">
        <Cover p={p} />
        <div className="story">
          <section className="chapter"><h2>The short version</h2><div className="body"><p className="first">{p.intro}</p></div></section>
          <section className="chapter"><h2>The problem</h2><div className="body"><p>{p.problem}</p></div></section>
          <section className="chapter"><h2>My approach</h2><div className="body">{p.approach.map((t) => <p key={t}>{t}</p>)}</div></section>
          <section className="chapter"><h2>My part</h2><div className="body"><p>{p.contribution}</p></div></section>
          <section className="chapter"><h2>How it works</h2><div className="body"><ol className="flow">{p.architecture.map((a) => <li key={a.part}><h3>{a.part}</h3><p>{a.does}</p></li>)}</ol></div></section>
          <section className="chapter"><h2>What was hard</h2><div className="body hard">{p.challenges.map((c) => <div key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}</div></section>
          <section className="chapter"><h2>How I built it</h2><div className="body"><ul className="bullets">{p.implementation.map((t) => <li key={t}>{t}</li>)}</ul></div></section>
          <section className="proof"><h2>{p.resultsTitle}</h2><div className="figures">{p.results.map((r) => <div key={r.label}><b>{r.value}</b><span>{r.label}</span></div>)}</div><p>{p.resultsNote}</p></section>
          <section className="gallery"><Gallery slug={p.slug} /></section>
          <section className="wordbox"><Words only={p.words} title="Words on this page" /></section>
          <section className="chapter after !pb-0"><h2>What comes next</h2><div className="body"><p>{p.next}</p>{p.links.map((l) => <a key={l.href} className="btn" href={l.href} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{l.label}</a>)}</div></section>
        </div>
        <nav className="turn mt-28" aria-label="More projects">
          <TLink href={`/work/${prev.slug}/`}>Previous<b>{prev.name}</b></TLink>
          <TLink href={`/work/${next.slug}/`}>Next<b>{next.name}</b></TLink>
        </nav>
      </main>
      <Footer />
    </>
  );
}
