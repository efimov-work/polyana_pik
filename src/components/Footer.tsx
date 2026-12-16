import Link from 'next/link';
import { asset } from '@/lib/asset';
import { CONTACTS } from '@/lib/content';
import { navigation } from '@/lib/site';

export default function Footer() {
  return (
    <footer data-section="footer" style={{ borderTop: '1px solid rgba(244,241,236,.12)' }}>
      <div
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          padding: '40px clamp(20px,4.5vw,64px) 56px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
          gap: '32px 64px',
          fontSize: 13,
          lineHeight: 1.6,
          color: '#8E958F'
        }}
      >
        <div>
          <img src={asset('/logo.svg')} alt="Поляна Пик" width={121} height={73} loading="lazy" decoding="async" style={{ height: 40, width: 'auto', display: 'block' }} />
          <div style={{ marginTop: 12 }}>
            <a className="phone-link" href={CONTACTS.phoneHref}>
              {CONTACTS.phone}
            </a>
          </div>
        </div>
        <div>
          <nav aria-label="Разделы сайта" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px' }}>
            {navigation.map(({ path, label }) => <Link key={path} href={path}>{label}</Link>)}
            <Link href="/site-map">Карта сайта</Link>
            <Link href="/privacy">Обработка данных</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
