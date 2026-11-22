/// <reference types="react/canary" />

import { ViewTransition, type ReactNode } from 'react';

const direction = {
  'guide-forward': 'guide-forward',
  'guide-back': 'guide-back',
  default: 'none'
};

export default function SectionTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={direction} exit={direction} default="none">
      {children}
    </ViewTransition>
  );
}
