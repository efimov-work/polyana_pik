import type { ReactNode } from 'react';
import styles from '@/app/site.module.css';

const RIDGE =
  '0,366 194,272 238,294 324,236 454,308 540,265 583,279 641,236 698,294 914,150 950,164 986,114 1022,128 1102,20 1202,150 1260,121 1440,229';

export default function Mountain({ children }: { children: ReactNode }) {
  return (
    <section className={styles.mountain} data-interlude="">
      <svg className={styles.ridge} data-il-hills="0.12" viewBox="0 -20 1440 420" preserveAspectRatio="none" aria-hidden="true">
        <polyline data-il-line="" points={RIDGE} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={styles.callout}>{children}</div>
    </section>
  );
}
