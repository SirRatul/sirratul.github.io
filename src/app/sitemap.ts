import type { MetadataRoute } from 'next';
import { getAllProjectSlugs } from '@/contents/projects';
import { SITE_URL } from '@/utils/metadata';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/projects` },
    ...getAllProjectSlugs().map((slug) => ({ url: `${SITE_URL}/projects/${slug}` })),
  ];
}
