import Link from 'next/link';
import Footer from '@/components/Footer';
import SiteHeader from '@/components/SiteHeader';
import { CONTACTS } from '@/lib/content';
import { guideMetadata } from '../guide/metadata';
import styles from '../site.module.css';

export const metadata = guideMetadata(
  '/privacy',
  'Обработка данных заявки',
  'Какие данные отправляются через форму и чат «Поляна Пик».',
  'guide',
  'website'
);

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader section="privacy" />
      <main className={styles.shell}>
        <nav className={styles.breadcrumbs} aria-label="Путь по сайту">
          <Link href="/">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">Обработка данных</span>
        </nav>
        <header className={styles.intro}><h1>Обработка данных заявки</h1></header>
        <section>
          <h2>Что отправляется</h2>
          <p>В заявке сохраняются номер телефона и сведения, которые вы добавили в форму: имя, цель покупки, комментарий или удобное время просмотра. Если вы запросили цену определённой планировки, её название сохраняется вместе с заявкой.</p>
          <p>Чат отправляет введённые сообщения. Когда в сообщении есть номер телефона, сайт сохраняет заявку с номером и текстом сообщения.</p>
        </section>
        <section className={styles.section}>
          <h2>Для чего нужны данные</h2>
          <p>Номер и содержание заявки нужны, чтобы ответить на вопрос, сообщить цены и наличие или согласовать просмотр. Заявки сохраняются на сервере. При настроенной отправке уведомления о заявках и переписке поступают в Telegram.</p>
        </section>
        <section className={styles.section}>
          <h2>Вопросы о заявке</h2>
          <p>По вопросам обработки данных или удаления заявки свяжитесь с отделом продаж по номеру <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
