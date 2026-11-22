import Link from 'next/link';
import { asset } from '@/lib/asset';
import { CONTACTS } from '@/lib/content';
import { GUIDE_PATH } from '@/lib/guide';
import styles from './SiteHeader.module.css';

export default function SiteHeader({ section }: { section: 'home' | 'guide' }) {
  const onHome = section === 'home';
  const returnTransition = onHome ? undefined : ['guide-back'];

  return (
    <header className={`${styles.header} ${onHome ? styles.hero : styles.guide}`} style={{ viewTransitionName: 'site-header' }}>
      <Link href="/" transitionTypes={returnTransition} aria-label="Поляна Пик, главная">
        <img className={styles.logo} src={asset('/logo.svg')} width={121} height={73} alt="" />
      </Link>
      <nav className={styles.nav} aria-label="Основная навигация">
        <Link href="/" transitionTypes={returnTransition} aria-current={onHome ? 'page' : undefined}>Главная</Link>
        <Link href={GUIDE_PATH} transitionTypes={onHome ? ['guide-forward'] : undefined} aria-current={onHome ? undefined : 'location'}>Гид покупателя</Link>
      </nav>
      <a className={`phone-link ${styles.phone}`} href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
    </header>
  );
}
