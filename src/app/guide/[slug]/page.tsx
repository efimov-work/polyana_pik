import Link from 'next/link';
import { notFound } from 'next/navigation';
import { asset } from '@/lib/asset';
import { articlePath, articles, articlesBySlug, GUIDE_PATH } from '@/lib/guide';
import { coverLabels, floorPlans, guideCover, plansPage } from '@/lib/guide/images';
import { sources } from '@/lib/guide/types';
import { REQUEST_ID } from '@/lib/interest';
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
      <nav className={styles.breadcrumbs} aria-label="Навигация по разделу">
        {breadcrumbs.map((item) => item.href
          ? <span key={item.name}><Link href={item.href}>{item.name}</Link><span aria-hidden="true"> / </span></span>
          : <span key={item.name} aria-current="page">{item.name}</span>
        )}
      </nav>
      <article>
        <header className={styles.lead}>
          <p className={styles.topic}>{article.topic}</p>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
        </header>
        <figure className={styles.coverFrame}>
          {cover.kind === 'plan' ? (
            <a className={styles.coverLink} href={asset(cover.path)} aria-label={`Увеличить. ${cover.alt}`}>
              {coverImage}
            </a>
          ) : coverImage}
          <figcaption className={styles.credit}>{coverLabels[cover.kind]}. <a href={cover.source}>Материалы «Поляна Пик»</a></figcaption>
        </figure>
        <div className={styles.copy}>
          {article.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.text.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            </section>
          ))}
          {article.sources?.length ? (
            <section className={styles.references}>
              <h2>Источники</h2>
              <ul>{article.sources.map((key) => <li key={key}><a href={sources[key].url}>{sources[key].label}</a></li>)}</ul>
            </section>
          ) : null}
        </div>
        {plans && (
          <section className={styles.plans} aria-labelledby="plans-title">
            <h2 id="plans-title">Планы из каталога проекта</h2>
            <p>Нажмите на схему, чтобы увеличить её. План конкретного лота сверяйте по корпусу, этажу и номеру.</p>
            <ul className={styles.planGrid}>
              {plans.map(({ path, label }) => (
                <li key={path}>
                  <a href={asset(path)} aria-label={`Увеличить. ${label}`}>
                    <img src={asset(path)} alt="" width={640} height={480} loading="lazy" decoding="async" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles.credit}><a href={plansPage}>Все опубликованные планы на сайте «Поляна Пик»</a></p>
          </section>
        )}
      </article>
      <aside className={styles.cta} aria-labelledby="consultation-title">
        <div>
          <h2 id="consultation-title">Подбор лота в «Поляна Пик»</h2>
          <p>Запросите свободные варианты, планы и условия покупки.</p>
        </div>
        <Link href={`/#${REQUEST_ID}`}>Оставить заявку</Link>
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
