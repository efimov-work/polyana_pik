'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const EASE = 'cubic-bezier(.2,.7,.2,1)';
const REVEAL_BUFFER = 160;

type Pending = { el: Element; fn: () => void };

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let pending: Pending[] = [];
    const running = new Set<Animation>();
    const clipTargets = new Set(document.querySelectorAll<HTMLElement>('[data-clip]'));
    const revealOrder = new Map<HTMLElement, number>();

    const play = (el: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
      const animation = el.animate(frames, { ...options, fill: 'backwards' });
      running.add(animation);
      const forget = () => running.delete(animation);
      animation.finished.then(forget, forget);
    };

    clipTargets.forEach((el) => {
      const round = `round ${Number(el.dataset.clip) || 0}px`;
      pending.push({
        el,
        fn: () => play(
          el,
          [{ clipPath: `inset(100% 0 0 0 ${round})` }, { clipPath: `inset(0 0 0 0 ${round})` }],
          {
            duration: 1300,
            delay: (revealOrder.get(el) ?? 0) * 120,
            easing: 'cubic-bezier(.7,0,.2,1)'
          }
        )
      });
    });

    const il = document.querySelector<HTMLElement>('[data-interlude]');
    const hills = il ? Array.from(il.querySelectorAll<SVGSVGElement>('[data-il-hills]')) : [];
    const ilLogo = il?.querySelector<HTMLElement>('[data-il-logo]') ?? null;
    const ilLine = il?.querySelector<SVGPolylineElement>('[data-il-line]') ?? null;
    if (il) {
      pending.push({
        el: il,
        fn: () => {
          if (ilLine) {
            const length = ilLine.getTotalLength();
            play(
              ilLine,
              [
                { strokeDasharray: String(length), strokeDashoffset: length },
                { strokeDasharray: String(length), strokeDashoffset: 0 }
              ],
              { duration: 2200, delay: 150, easing: 'cubic-bezier(.6,0,.3,1)' }
            );
          }
          if (ilLogo) {
            play(
              ilLogo,
              [
                { opacity: 0, transform: 'translateY(24px)', filter: 'blur(8px)' },
                { opacity: 1, transform: 'none', filter: 'blur(0)' }
              ],
              { duration: 1100, delay: 1500, easing: EASE }
            );
          }
        }
      });
    }

    const targets: [HTMLElement, number][] = [];
    document.querySelectorAll<HTMLElement>('[data-section]:not([data-section="hero"])').forEach((sec) => {
      sec.querySelectorAll<HTMLElement>('h2, h2 ~ p, h2 + div').forEach((el) => {
        if (!el.closest('[data-noreveal]')) targets.push([el, 0]);
      });
      sec.querySelectorAll<HTMLElement>('*').forEach((el) => {
        if (el.hasAttribute('data-noreveal')) {
          targets.push([el, 0]);
          return;
        }
        if (el.closest('[data-noreveal]') || el.closest('[data-px]')) return;
        if (getComputedStyle(el).display !== 'grid' || el.children.length < 2) return;
        Array.from(el.children).forEach((c, i) => {
          if (c instanceof HTMLElement && !c.matches('h2') && !c.querySelector('h2')) targets.push([c, i]);
        });
      });
    });

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      targets.push([el, Number(el.dataset.reveal) || 0]);
    });

    targets.forEach(([el, i]) => {
      if (revealOrder.has(el)) return;
      revealOrder.set(el, i);
      if (clipTargets.has(el)) return;
      const subtle = el.hasAttribute('data-reveal');
      pending.push({
        el,
        fn: () => play(
          el,
          [
            { opacity: 0, transform: subtle ? 'translateY(16px)' : 'translateY(48px) scale(.98)' },
            { opacity: 1, transform: 'none' }
          ],
          { duration: subtle ? 550 : 900, delay: Math.min(i, 3) * 65, easing: EASE }
        )
      });
    });

    const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-px]'));

    const revealNearby = (vh: number) => {
      pending = pending.filter(({ el, fn }) => {
        const top = el.getBoundingClientRect().top;
        if (top >= vh + REVEAL_BUFFER) return true;
        // Skip content that has already entered the viewport.
        if (top >= vh) fn();
        return false;
      });
    };

    const update = () => {
      const vh = window.innerHeight;
      revealNearby(vh);

      parallax.forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        const c = r.top + r.height / 2 - vh / 2;
        const y = Math.max(-40, Math.min(40, c * Number(el.dataset.px)));
        el.style.transform = `translateY(${y.toFixed(1)}px)`;
      });

      if (il) {
        const r = il.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh + 200) {
          const p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height * 0.4)));
          hills.forEach((h) => {
            h.style.transform = `translateY(${((1 - p) * 160 * Number(h.dataset.ilHills)).toFixed(1)}px)`;
          });
        }
      }
    };

    let raf = 0;
    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    revealNearby(window.innerHeight);

    const kb = document.querySelector<HTMLElement>('[data-kb]');
    const kbWatch = kb
      ? new IntersectionObserver(([entry]) => kb.classList.toggle('kb--paused', !entry.isIntersecting))
      : null;
    if (kb) kbWatch?.observe(kb.parentElement ?? kb);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      kbWatch?.disconnect();
      kb?.classList.remove('kb--paused');
      running.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}
