'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { asset } from '@/lib/asset';
import { categories } from '@/lib/site';
import { plansByCategory, planId } from '@/lib/guide/images';
import { requestHref } from '@/lib/interest';
import ImageGallery from './ImageGallery';
import styles from './PlanSpread.module.css';

type Category = (typeof categories)[number];
const interiors = {
  studio: ['gallery-6', 'Гостиная с диваном и обеденной зоной'],
  'one-bedroom': ['format-apartments', 'Спальня с отделкой из дерева'],
  'two-bedroom': ['gallery-4', 'Кухня и обеденная зона'],
  penthouses: ['format-penthouse', 'Двухуровневая гостиная с камином']
} as const;

export default function PlanSpread({ category }: { category?: Category }) {
  const [selected, setSelected] = useState<Category>(categories[1]);
  const [index, setIndex] = useState(0);
  const { id, label, area } = category ?? selected;
  const [photo, alt] = interiors[id];
  const plans = category ? plansByCategory[id] : plansByCategory[id].slice(0, 1);
  const current = plans[index];
  const images = plans.map(({ path, label, detail }) => ({
    src: asset(path), alt: label, detail, requestUrl: requestHref('price', planId(path))
  }));

  return (
    <div className={styles.spread}>
      {!category && (
        <div className={styles.choices} role="group" aria-label="Выбрать тип планировки">
          {categories.map(item => (
            <button key={item.id} type="button" aria-pressed={id === item.id}
              onClick={() => { setIndex(0); setSelected(item); }}>
              {item.label}<span>{item.area}</span>
            </button>
          ))}
        </div>
      )}
      <div className={styles.pair}>
        <figure>
          <img key={photo} className={styles.interior} src={asset(`/assets/${photo}.webp`)} alt={alt}
            width="800" height="540" loading="lazy" />
          <figcaption>Визуализация интерьера комплекса</figcaption>
        </figure>
        <div className={styles.drawing}>
          <ImageGallery key={id} title={`${label}, ${area}`} images={images} selectedIndex={index}
            onSelect={setIndex} className={styles.sheet} thumbnailClassName={styles.plan}
            thumbnailWidth={480} thumbnailHeight={480} />
          <div className={styles.control} aria-live="polite">
            {category && plans.length > 1 ? (
              <div className={styles.switcher} role="group" aria-label="Варианты планировки">
                {plans.map((plan, i) => (
                  <button type="button" key={plan.path} aria-label={plan.label} aria-pressed={index === i}
                    onClick={() => setIndex(i)}>
                    <img alt="" src={asset(plan.path)} width={48} height={48} loading="lazy" />
                  </button>
                ))}
              </div>
            ) : <span>{category ? 'Пример планировки' : label}</span>}
            {category
              ? <Link aria-label={`Узнать цену: ${current.label}`} href={images[index].requestUrl}>Узнать цену <ArrowUpRight size={20} aria-hidden /></Link>
              : <Link href={`/apartments#${id}`}>В каталог <ArrowUpRight size={20} aria-hidden /></Link>}
          </div>
          {category && <p className={styles.description}>{current.detail}</p>}
        </div>
      </div>
    </div>
  );
}
