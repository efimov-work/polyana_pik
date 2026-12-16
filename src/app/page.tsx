import { Camera, Images, MapPin, Waves } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import PlanSpread from '@/components/PlanSpread';
import SiteHeader from '@/components/SiteHeader';
import { GuideLinks, PurchaseLink } from '@/components/SiteContent';
import { asset } from '@/lib/asset';
import { requestHref, REQUEST_ID } from '@/lib/interest';
import { buildJsonLd } from '@/lib/seo';
import { mapAddress } from '@/lib/site';
import styles from './site.module.css';

export default function Page() {
  return (
    <>
      <SiteHeader section="home" />
      <main className={styles.shell}>
        <section className={styles.hero}>
          <div className={styles.heroTop}>
            <div>
              <h1>Апартаменты «Поляна Пик»</h1>
              <Link className={styles.address} href="/complex#address"><MapPin size={18} aria-hidden />{mapAddress}</Link>
            </div>
            <div className={styles.actions} id={REQUEST_ID}>
              <Link className={styles.button} href="/apartments">Все планировки</Link>
              <Link className={styles.secondary} href={requestHref()}>Узнать цены</Link>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <div><img src={asset('/assets/hero-1200.webp')}
              srcSet={`${asset('/assets/hero-1200.webp')} 1200w, ${asset('/assets/hero.webp')} 2400w`}
              sizes="(max-width: 767px) 100vw, 65vw"
              alt="Визуализация корпусов «Поляна Пик» на фоне гор"
              width={1200} height={805} fetchPriority="high" /></div>
            <div><img src={asset('/assets/infrastructure.webp')} width={560} height={840}
              alt="Визуализация бассейна с панорамными окнами" /></div>
          </div>
          <nav className={styles.explore} aria-label="О комплексе">
            <Link href="/complex#interiors"><Images aria-hidden />Интерьеры</Link>
            <Link href="/complex#services"><Waves aria-hidden />Бассейн и сервисы</Link>
            <Link href="/complex#construction"><Camera aria-hidden />Фото стройки за август 2026</Link>
          </nav>
        </section>
        <section className={styles.selector}>
          <div className={styles.row}>
            <h2>Выбрать планировку</h2>
            <Link className={styles.textLink} href="/apartments">Все варианты</Link>
          </div>
          <PlanSpread />
          <nav className={styles.localNav} aria-label="Другие предложения">
            <Link href="/apartments#chalets">Шале</Link>
            <Link href="/apartments#commercial">Коммерческие помещения</Link>
          </nav>
        </section>
        <section className={`${styles.section} ${styles.split}`}>
          <div>
            <h2>Как купить апартаменты</h2>
            <p>Как сравнить полную оплату и рассрочку, что входит в цену и какие документы нужны до бронирования.</p>
            <Link className={styles.textLink} href="/purchase">Порядок покупки</Link>
          </div>
          <div>
            <h2>Гид покупателя</h2>
            <GuideLinks slugs={['ceny', 'apartamenty-ili-kvartira', 'dohodnost']} />
            <Link className={styles.textLink} href="/guide">Все статьи</Link>
          </div>
        </section>
        <section className={styles.visit}>
          <img src={asset('/assets/why-main.webp')} alt="Визуализация внутреннего двора комплекса" width={900} height={600} loading="lazy" />
          <div>
            <h2>Просмотр комплекса</h2>
            <PurchaseLink type="viewing" />
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }} />
    </>
  );
}
