import type { Metadata } from 'next';

export const SITE_URL = 'https://sirratul.github.io';
export const DEFAULT_SOCIAL_IMAGE = '/meta.webp';

type PageMetadata = {
  title: string;
  description: string;
  /** Path of the page, e.g. "/projects" */
  path: string;
  /** Image for link previews, about 1200px wide */
  image?: string;
};

/**
 * Next.js replaces nested fields such as `openGraph` instead of merging them with the layout's,
 * so every page has to set the full object.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_SOCIAL_IMAGE,
}: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      title,
      description,
      images: [image],
      siteName: 'sirratul.github.io',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
