import { BASE_PATH } from './asset';
import { COMPLEX, SERVICES } from './content';

export const DEFAULT_SITE_URL = 'http://localhost:3000';

export const SITE_NAME = 'Поляна Пик';

export const YANDEX_VERIFICATION = process.env.YANDEX_VERIFICATION || undefined;
export const GOOGLE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION || undefined;

export const NOINDEX = process.env.SITE_NOINDEX === '1' || siteOrigin() === DEFAULT_SITE_URL;

export const TITLE = 'Поляна Пик: купить апартаменты в Красной Поляне';
export const DESCRIPTION =
  'Апартаменты, пентхаусы и шале в комплексе «Поляна Пик» на улице Защитников Кавказа, 77. Планировки, сервисы и условия покупки. Запросите свободные лоты и цены.';

export function siteOrigin(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (!raw) return DEFAULT_SITE_URL;
  try {
    const url = new URL(raw);
    return ['http:', 'https:'].includes(url.protocol) ? url.origin : DEFAULT_SITE_URL;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function siteUrl(): string {
  return `${siteOrigin()}${BASE_PATH}`;
}

export function buildJsonLd(): Record<string, unknown> {
  const url = siteUrl();
  const site = `${url}/#website`;
  const page = `${url}/#webpage`;
  const complex = `${url}/#complex`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': site,
        url,
        name: SITE_NAME,
        inLanguage: 'ru-RU'
      },
      {
        '@type': 'WebPage',
        '@id': page,
        url,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: 'ru-RU',
        isPartOf: { '@id': site },
        about: { '@id': complex },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${url}/opengraph-image.jpg` }
      },
      {
        '@type': 'ApartmentComplex',
        '@id': complex,
        name: COMPLEX.name,
        description: DESCRIPTION,
        url,
        logo: { '@type': 'ImageObject', '@id': `${url}/#logo`, url: `${url}/logo.png`, contentUrl: `${url}/logo.png`, width: 1000, height: 1000, caption: SITE_NAME },
        image: [`${url}/assets/hero.webp`, `${url}/opengraph-image.jpg`, { '@id': `${url}/#logo` }],
        address: {
          '@type': 'PostalAddress',
          addressCountry: COMPLEX.country,
          addressRegion: COMPLEX.region,
          addressLocality: COMPLEX.locality,
          streetAddress: COMPLEX.street
        },
        amenityFeature: SERVICES.map((name) => ({
          '@type': 'LocationFeatureSpecification',
          name,
          value: true
        }))
      }
    ]
  };
}
