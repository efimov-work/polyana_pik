import GuideDirectory from './GuideDirectory';
import Link from 'next/link';
import { articlePath, groups, GUIDE_PATH } from '@/lib/guide';
import { guideMetadata } from './metadata';
import styles from './guide.module.css';

const title = 'Гид покупателя';
const description = 'Планировки «Поляна Пик», условия покупки, документы, сервисы комплекса и жизнь в Красной Поляне. Ответы на вопросы о покупке недвижимости в горах.';

export const metadata = guideMetadata(GUIDE_PATH, title, description, 'guide', 'website');

export default function GuidePage() {
  return (
    <main className={styles.shell}>
      <nav className={styles.breadcrumbs} aria-label="Навигация по разделу">
        <Link href="/">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">Гид покупателя</span>
      </nav>
      <div className={`${styles.lead} page-in`}>
        <h1>{title}</h1>
      </div>
      <GuideDirectory topics={groups.map(({ id, title, articles }) => ({
        id, title,
        articles: articles.map(({ slug, title, description, sections }) => ({
          path: articlePath(slug), title, description, headings: sections.map(section => section.title)
        }))
      }))} />
    </main>
  );
}
