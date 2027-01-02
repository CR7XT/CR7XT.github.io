import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/data/projects';
import { SITE } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/`, priority: 1 }, ...PROJECTS.map((p) => ({ url: `${SITE}/work/${p.slug}/`, priority: 0.7 }))];
}
