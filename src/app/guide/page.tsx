import Link from 'next/link';
import { asset } from '@/lib/asset';
import { articlePath, groups, GUIDE_PATH } from '@/lib/guide';
import { guideThumbnail, plansPage } from '@/lib/guide/images';
import { guideMetadata } from './metadata';
import styles from './guide.module.css';

const title = 'Гид покупателя';
const description = 'Планировки «Поляна Пик», условия покупки, документы, сервисы комплекса и жизнь в Красной Поляне. Ответы на вопросы о покупке недвижимости в горах.';

export const metadata = guideMetadata(GUIDE_PATH, title, description, 'guide', 'website');

export default function GuidePage() {
  return (
    <main className={styles.shell}>
      <nav className={styles.breadcrumbs} aria-label="Навигация по разделу">
        <Link href="/">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">Гид покупателя</span>
      </nav>
      <div className={styles.lead}>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <nav className={styles.topics} aria-label="Темы гида">
        {groups.map((group) => <a key={group.id} href={`#${group.id}`}>{group.title}</a>)}
      </nav>
      {groups.map((group) => (
        <section className={styles.group} key={group.id} id={group.id} aria-labelledby={`heading-${group.id}`}>
          <h2 id={`heading-${group.id}`}>{group.title}</h2>
          <ul className={styles.grid}>
            {group.articles.map((article) => (
              <li key={article.slug}>
                <Link href={articlePath(article.slug)} className={styles.card}>
                  <img src={asset(guideThumbnail(article.slug))} alt="" width={480} height={240} loading="lazy" decoding="async" />
                  <div>
                    <h3>{article.title}</h3>
                    <p>{article.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className={styles.credit}>Изображения из <a href={plansPage}>материалов «Поляна Пик»</a>.</p>
    </main>
  );
}
