import type { MetadataRoute } from 'next';
import { NOINDEX, siteUrl } from '@/lib/seo';
import { articles, articlePath, GUIDE_PATH } from '@/lib/guide';
import { guideCover } from '@/lib/guide/images';
import { guideUrl } from './guide/metadata';

export const dynamic = 'force-static';

const BUILT_AT = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  if (NOINDEX) return [];
  return [
    {
      url: siteUrl(),
      lastModified: BUILT_AT,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${siteUrl()}/assets/hero.webp`, `${siteUrl()}/opengraph-image.jpg`, `${siteUrl()}/logo.png`]
    },
    { url: guideUrl(GUIDE_PATH) },
    ...articles.map((article) => ({
      url: guideUrl(articlePath(article.slug)),
      images: [`${siteUrl()}${guideCover(article.slug).path}`]
    }))
  ];
}
