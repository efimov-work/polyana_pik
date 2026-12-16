'use client';

import { Menu, Phone, X } from 'lucide-react';
import { useRef, useState } from 'react';
import ChatWidget from './ChatWidget';
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { CONTACTS } from '@/lib/content';
import { navigation } from '@/lib/site';
import styles from './SiteHeader.module.css';

export default function SiteHeader({ section }: { section: string }) {
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header className={styles.header} onKeyDown={event => {
      if (expanded && event.key === 'Escape') {
        setExpanded(false);
        trigger.current?.focus();
      }
    }}>
      <Link href="/" aria-label="Поляна Пик, главная">
        <img className={styles.logo} src={asset('/logo.svg')} width={121} height={73} alt="" />
      </Link>
      <button ref={trigger} type="button" className={styles.menu} aria-controls="main-nav"
        aria-expanded={expanded} aria-label={expanded ? 'Закрыть меню' : 'Открыть меню'}
        onClick={() => setExpanded(!expanded)}>
        {expanded ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <nav id="main-nav" data-open={expanded} onClick={() => setExpanded(false)} className={styles.nav} aria-label="Основная навигация">
        <Link href="/" aria-current={section === 'home' ? 'page' : undefined}>Главная</Link>
        {navigation.map(({ path, label }) => (
          <Link key={path} href={path} aria-current={path === `/${section}` ? (section === 'guide' ? 'location' : 'page') : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <div className={styles.contact}>
        <a className={styles.phone} href={CONTACTS.phoneHref} aria-label={`Позвонить ${CONTACTS.phone}`}><Phone size={18} aria-hidden /><span>{CONTACTS.phone}</span></a>
        {section === 'home' && <ChatWidget />}
      </div>
    </header>
  );
}
