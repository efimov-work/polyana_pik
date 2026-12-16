/// <reference types="react/canary" />

import { ViewTransition, type ReactNode } from 'react';

const pageMotion = { 'home-leave': 'from-home', default: 'page-swap' };

export default function SectionTransition({ children, home = false }: { children: ReactNode; home?: boolean }) {
  const motion = home ? 'home-swap' : pageMotion;
  return (
    <ViewTransition name={home ? 'home-content' : 'page-content'} share={motion} enter={motion} exit={motion} default="none">
      {children}
    </ViewTransition>
  );
}
