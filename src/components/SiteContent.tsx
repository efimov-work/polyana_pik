import Link from 'next/link';
import { asset } from '@/lib/asset';
import { planId, type Plan } from '@/lib/guide/images';
import { requestHref, type RequestType } from '@/lib/interest';
import { articlePath, articlesBySlug } from '@/lib/guide';
import type { Article } from '@/lib/guide/types';
import styles from '@/app/site.module.css';

export function GuideLinks({ slugs }: { slugs: readonly Article['slug'][] }) {
  return (
    <ul className={styles.links}>
      {slugs.map((slug) => {
        const article = articlesBySlug.get(slug);
        if (!article) return null;
        return <li key={slug}><Link href={articlePath(slug)}>{article.title}</Link></li>;
      })}
    </ul>
  );
}

export function PurchaseLink({ type = 'price', children }: { type?: RequestType; children?: React.ReactNode }) {
  const label = type === 'viewing' ? 'Записаться на просмотр' : 'Запросить цены и наличие';
  return <Link className={styles.button} href={requestHref(type)}>{children ?? label}</Link>;
}

export function planImage({ path, label, detail }: Plan) {
  return { src: asset(path), alt: label, label, detail, requestUrl: requestHref('price', planId(path)) };
}
