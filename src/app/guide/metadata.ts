import type { Metadata } from 'next';
import { SITE_NAME, siteUrl } from '@/lib/seo';
import { guideCover, type CoverKey } from '@/lib/guide/images';

export function guideUrl(path: string) {
  const suffix = process.env.STATIC_EXPORT === '1' ? '/' : '';
  return `${siteUrl()}${path}${suffix}`;
}

export function guideMetadata(
  path: string,
  title: string,
  description: string,
  cover: CoverKey,
  type: 'website' | 'article'
): Metadata {
  const url = guideUrl(path);
  const { path: imagePath, alt } = guideCover(cover);
  const image = `${siteUrl()}${imagePath}`;
  return {
    title: title.includes(SITE_NAME) ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { type, url, title, description, siteName: SITE_NAME, locale: 'ru_RU', images: [{ url: image, alt }] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image, alt }] }
  };
}
