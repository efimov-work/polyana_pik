'use client';

import { Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import styles from './guide.module.css';

type Topic = {
  id: string;
  title: string;
  articles: { path: string; title: string; description: string; headings: string[] }[];
};

function normalize(value: string) {
  return value.toLowerCase().replaceAll('ё', 'е').replace(/[^а-яa-z0-9]+/g, ' ').trim();
}

export default function GuideDirectory({ topics }: { topics: Topic[] }) {
  const [query, setQuery] = useState('');
  const terms = normalize(query).split(' ');
  const results = topics.map(group => ({
    ...group,
    articles: group.articles.filter(({ title, description, headings }) => {
      const text = normalize([title, description, ...headings].join(' '));
      return terms.every(term => text.includes(term));
    })
  })).filter(group => group.articles.length);

  return (
    <>
      <search className={styles.search}>
        <label className={styles.searchField}>
          <Search size={20} aria-hidden />
          <input type="search" aria-label="Поиск по гиду" placeholder="Поиск по гиду" value={query}
            onChange={event => setQuery(event.currentTarget.value)} />
        </label>
        <span role="status">{query && `Найдено статей: ${results.reduce((sum, group) => sum + group.articles.length, 0)}`}</span>
      </search>
      {results.length ? (
        <nav className={styles.topics} aria-label="Темы гида">
          {results.map(group => <a key={group.id} href={`#${group.id}`}>{group.title}</a>)}
        </nav>
      ) : <button className={styles.reset} onClick={() => setQuery('')}>Показать все статьи</button>}
      {results.map(group => (
        <section className={styles.group} key={group.id} id={group.id}>
          <h2>{group.title}</h2>
          <ul className={styles.articleList}>
            {group.articles.map(article => (
              <li key={article.path}>
                <h3><Link href={article.path}>{article.title}</Link></h3>
                <p>{article.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
