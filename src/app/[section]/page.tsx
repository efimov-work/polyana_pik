import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ContactRequest } from '@/components/AgentForm';
import Footer from '@/components/Footer';
import ImageGallery from '@/components/ImageGallery';
import SiteHeader from '@/components/SiteHeader';
import PlanSpread from '@/components/PlanSpread';
import { GuideLinks, PurchaseLink } from '@/components/SiteContent';
import { asset } from '@/lib/asset';
import { COMPLEX, CONTACTS, GALLERY } from '@/lib/content';
import { coverLabels, guideCover } from '@/lib/guide/images';
import { sources } from '@/lib/guide/types';
import { REQUEST_ID } from '@/lib/interest';
import { categories, mapAddress, sections, type SiteSection } from '@/lib/site';
import { guideMetadata } from '../guide/metadata';
import styles from '../site.module.css';

type Props = { params: Promise<{ section: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

async function getSection(params: Props['params']) {
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();
  return section as SiteSection;
}

export async function generateMetadata({ params }: Props) {
  const section = await getSection(params);
  const { title, description } = sections[section];
  return guideMetadata(`/${section}`, title, description, 'guide', 'website');
}

function Apartments() {
  return (
    <>
      <section id="apartments">
        <nav className={styles.localNav} aria-label="Форматы недвижимости">
          {categories.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          <a href="#chalets">Шале</a>
          <a href="#commercial">Коммерция</a>
        </nav>
        <div className={styles.catalog}>
          {categories.map(category => {
            const { id, label, area, guide } = category;
            return (
              <section className={styles.section} key={id} id={id}>
                <div className={styles.row}>
                  <h2>{label} <span>{area}</span></h2>
                  <GuideLinks slugs={[guide]} />
                </div>
                <PlanSpread category={category} />
              </section>
            );
          })}
        </div>
      </section>
      <div className={`${styles.section} ${styles.split}`}>
        <section id="chalets">
          <h2>Шале</h2>
          <p>Семь коттеджей площадью от 176 м². Панорамное остекление, отделка в альпийском стиле и бытовая техника.</p>
          <Link className={styles.textLink} href="/guide/shale">Сравнить шале и апартаменты</Link>
        </section>
        <section id="commercial">
          <h2>Коммерческие помещения</h2>
          <p>На первом этаже расположены помещения свободного назначения от 25 м². Вариант площадью 57,3 м² подходит для студии красоты или проката снаряжения.</p>
          <Link className={styles.textLink} href="/guide/kommercheskie-pomeshcheniya">Как выбрать помещение для бизнеса</Link>
        </section>
      </div>
      <div className={styles.section}><PurchaseLink /></div>
    </>
  );
}

function Purchase() {
  return (
    <>
      <PurchaseLink />
      <section className={styles.section}>
        <h2>От выбора лота до договора</h2>
        <ol className={styles.steps}>
          <li><strong>Цена и комплектация.</strong> В расчёте по номеру важны площадь, этаж, стоимость отделки, мебели и техники.</li>
          <li><strong>Способ оплаты.</strong> Для сравнения с полной оплатой сложите первый взнос и все платежи по рассрочке.</li>
          <li><strong>Просмотр.</strong> На месте проще оценить вид из окон, уровень шума и ширину проходов.</li>
          <li><strong>Документы.</strong> До бронирования сверьте корпус, этаж и номер с планом в приложении к договору.</li>
        </ol>
      </section>
      <div className={`${styles.section} ${styles.split}`}>
        <section>
          <h2>Цены и сроки</h2>
          <GuideLinks slugs={['ceny', 'rassrochka', 'hod-stroitelstva', 'osmotr']} />
        </section>
        <section>
          <h2>Документы проекта</h2>
          <GuideLinks slugs={['dokumenty', 'zastroishchik', 'apartamenty-ili-kvartira']} />
        </section>
      </div>
    </>
  );
}

function Complex() {
  const construction = guideCover('hod-stroitelstva');
  return (
    <>
      <div className={styles.split}>
        <section id="address">
          <h2>Адрес</h2>
          <p>{mapAddress}</p>
          <a className={styles.textLink} href={sources.map.url}>Открыть в Яндекс Картах</a>
          <GuideLinks slugs={['kak-dobratsya', 'adres-na-karte']} />
        </section>
        <section id="services">
          <h2>Сервисы в проекте</h2>
          <p>В концепции комплекса заявлены бассейн, спа, парковка, детский центр и гостиничные услуги.</p>
          <GuideLinks slugs={['spa-i-basseyn', 'parking', 'servisy-kompleksa']} />
        </section>
      </div>
      <section id="construction" className={`${styles.section} ${styles.split}`}>
        <div>
          <h2>Ход строительства</h2>
          <p>Проект реализует {COMPLEX.developer}.</p>
          <GuideLinks slugs={['hod-stroitelstva', 'dokumenty']} />
        </div>
        <figure className={styles.image}>
          <img src={asset(construction.path)} alt={construction.alt} width={1200} height={600} loading="lazy" />
          <figcaption>{coverLabels[construction.kind]}, август 2026 года</figcaption>
        </figure>
      </section>
      <section id="interiors" className={styles.section}>
        <h2>Интерьеры</h2>
        <p>Визуализации интерьеров.</p>
        <ImageGallery
          title="Интерьеры"
          images={GALLERY.map(({ img, alt }) => ({ src: img, alt }))}
          className={styles.cards}
          thumbnailClassName={styles.card}
          thumbnailWidth={640}
          thumbnailHeight={420}
        />
        <PurchaseLink type="viewing" />
      </section>
    </>
  );
}

function Contacts() {
  return (
    <div className={`${styles.split} ${styles.contacts}`}>
      <section className={`${styles.form} page-in`} id={REQUEST_ID} aria-label="Заявка в отдел продаж">
        <Suspense fallback={<div className={styles.placeholder} role="status">Загружаем форму…</div>}><ContactRequest /></Suspense>
      </section>
      <section>
        <h2>Отдел продаж</h2>
        <p><a className={styles.textLink} href={CONTACTS.phoneHref}>{CONTACTS.phone}</a></p>
        <h2>Адрес комплекса</h2>
        <p>{mapAddress}</p>
        <a className={styles.textLink} href={sources.map.url}>Открыть в Яндекс Картах</a>
      </section>
    </div>
  );
}

const content = { apartments: Apartments, purchase: Purchase, complex: Complex, contacts: Contacts };

export default async function SectionPage({ params }: Props) {
  const section = await getSection(params);
  const { title, description, label } = sections[section];
  const Content = content[section];
  return (
    <>
      <SiteHeader section={section} />
      <main className={styles.shell}>
        <nav className={styles.breadcrumbs} aria-label="Путь по сайту">
          <Link href="/">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">{label}</span>
        </nav>
        <header className={`${styles.intro} page-in`}>
          <h1>{section === 'contacts' ? label : title}</h1>
          {section !== 'apartments' && section !== 'contacts' && <p>{description}</p>}
        </header>
        <Content />
      </main>
      <Footer />
    </>
  );
}
