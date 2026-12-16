import Link from 'next/link';
import Footer from '@/components/Footer';
import SiteHeader from '@/components/SiteHeader';
import { GuideLinks } from '@/components/SiteContent';
import { groups } from '@/lib/guide';
import { categories, navigation } from '@/lib/site';
import { guideMetadata } from '../guide/metadata';
import styles from '../site.module.css';

export const metadata = guideMetadata('/site-map', 'Карта сайта', 'Все разделы сайта «Поляна Пик» и статьи гида покупателя.', 'guide', 'website');

export default function SiteMapPage() {
  return (
    <>
      <SiteHeader section="site-map" />
      <main className={styles.shell}>
        <header className={`${styles.intro} page-in`}><h1>Карта сайта</h1></header>
        <section>
          <h2>Основные разделы</h2>
          <ul className={styles.links}>
            <li><Link href="/">Главная</Link></li>
            {navigation.map(({ path, label }) => <li key={path}><Link href={path}>{label}</Link></li>)}
            <li><Link href="/privacy">Обработка данных</Link></li>
          </ul>
          <h2>Каталог недвижимости</h2>
          <ul className={styles.links}>
            {categories.map(({ id, label }) => <li key={id}><Link href={`/apartments#${id}`}>{label}</Link></li>)}
            <li><Link href="/apartments#chalets">Шале</Link></li>
            <li><Link href="/apartments#commercial">Коммерческие помещения</Link></li>
          </ul>
        </section>
        <section className={styles.section}>
          <h2>Статьи гида покупателя</h2>
          <div className={styles.split}>
            {groups.map(({ id, title, articles }) => (
              <section key={id}>
                <h3>{title}</h3>
                <GuideLinks slugs={articles.map(({ slug }) => slug)} />
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
