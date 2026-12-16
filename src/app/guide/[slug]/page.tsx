import YieldCalculator from '../YieldCalculator';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { asset } from '@/lib/asset';
import { articlePath, articles, articlesBySlug, GUIDE_PATH } from '@/lib/guide';
import { coverLabels, floorPlans, guideCover } from '@/lib/guide/images';
import { sources } from '@/lib/guide/types';
import ImageGallery from '@/components/ImageGallery';
import { planImage, PurchaseLink } from '@/components/SiteContent';
import { SITE_NAME, siteUrl } from '@/lib/seo';
import { guideMetadata, guideUrl } from '../metadata';
import styles from '../guide.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articlesBySlug.get(slug);
  if (!article) notFound();
  return guideMetadata(articlePath(slug), article.title, article.description, article.slug, 'article');
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articlesBySlug.get(slug);
  if (!article) notFound();
  const cover = guideCover(article.slug);
  const plans = floorPlans[article.slug];
  const references = article.sources?.filter(key =>
    !['polyanapeak.ru', 'parade-development.ru'].includes(new URL(sources[key].url).hostname)
  );
  const coverImage = (
    <img className={styles.cover} data-plan={cover.kind === 'plan' || undefined} src={asset(cover.path)} alt={cover.alt} width={1200} height={600} fetchPriority="high" />
  );
  const url = guideUrl(articlePath(slug));
  const breadcrumbs = [
    { name: 'Главная', href: '/', url: `${siteUrl()}/` },
    { name: 'Гид покупателя', href: GUIDE_PATH, url: guideUrl(GUIDE_PATH) },
    { name: article.title, url }
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, i) => ({
          '@type': 'ListItem', position: i + 1, name: item.name, item: item.url
        }))
      },
      {
        '@type': 'Article',
        headline: article.title,
        description: article.description,
        inLanguage: 'ru-RU',
        image: `${siteUrl()}${cover.path}`,
        mainEntityOfPage: url,
        publisher: { '@type': 'Organization', name: SITE_NAME, url: siteUrl() }
      }
    ]
  };

  return (
    <main className={styles.shell}>
      <nav className={styles.breadcrumbs} aria-label="Навигация по разделу">
        {breadcrumbs.map((item) => item.href
          ? <span key={item.name}><Link href={item.href}>{item.name}</Link><span aria-hidden="true"> / </span></span>
          : <span key={item.name} aria-current="page">{item.name}</span>
        )}
      </nav>
      <article>
        <header className={`${styles.lead} page-in`}>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
        </header>
        <div className={styles.articleGrid}>
          <aside className={styles.articleAside}>
            <nav className={styles.toc} aria-label="Содержание статьи">
              <h2>В статье</h2>
              <ol>
                {article.sections.map(({ title }, index) => (
                  <li key={title}><a href={`#section-${index + 1}`}>{title}</a></li>
                ))}
                {plans && <li><a href="#plans-title">Планы из каталога</a></li>}
              </ol>
            </nav>
            <figure className={styles.coverFrame}>
              {cover.kind === 'plan' ? (
                <a className={styles.coverLink} href={asset(cover.path)} aria-label={`Увеличить. ${cover.alt}`}>
                  {coverImage}
                </a>
              ) : coverImage}
              <figcaption className={styles.credit}>{coverLabels[cover.kind]}. Материалы «Поляна Пик».</figcaption>
            </figure>
          </aside>
          <div className={styles.copy}>
            {article.sections.map((section, index) => (
              <section key={section.title} id={`section-${index + 1}`}>
                <h2>{section.title}</h2>
                {section.text.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {slug === 'dohodnost' && index === 3 && <YieldCalculator />}
                {article.slug === 'ceny' && index === 0 && <p><PurchaseLink>Запросить актуальный прайс</PurchaseLink></p>}
                {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
              </section>
            ))}
            {references?.length ? (
              <section className={styles.references}>
                <h2>Источники</h2>
                <ul>{references.map((key) => <li key={key}><a href={sources[key].url}>{sources[key].label}</a></li>)}</ul>
              </section>
            ) : null}
          </div>
        </div>
        {plans && (
          <section className={styles.plans} aria-labelledby="plans-title">
            <h2 id="plans-title">Планы из каталога проекта</h2>
            <ImageGallery
              title="Планы из каталога проекта"
              images={plans.map(planImage)}
              className={styles.planGrid}
              thumbnailClassName={styles.planCard}
              thumbnailWidth={640}
              thumbnailHeight={480}
            />
            <p className={styles.credit}><Link href="/apartments">Сравнить планировки в каталоге</Link></p>
          </section>
        )}
      </article>
      <aside className={styles.cta} aria-labelledby="consultation-title">
        <div>
          <h2 id="consultation-title">Подбор лота в «Поляна Пик»</h2>
        </div>
        <PurchaseLink type={article.slug === 'osmotr' ? 'viewing' : 'price'} />
      </aside>
      <nav className={styles.related} aria-labelledby="related-title">
        <h2 id="related-title">Читайте также</h2>
        <ul>
          {article.related.map((key) => {
            const item = articlesBySlug.get(key);
            return item && <li key={key}><Link href={articlePath(key)}>{item.title}</Link></li>;
          })}
        </ul>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </main>
  );
}
