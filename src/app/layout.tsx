import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './tokens.css';
import './globals.css';
import { fonteDisplay, fonteMono, fonteTexto } from './fontes';

export const metadata: Metadata = {
  title: 'Rolê Ótimo | Weighted Interval Scheduling',
  description:
    'Escolha as festas que dão mais valor sem conflito de horário: o algoritmo Weighted Interval Scheduling passo a passo.',
};

export default function LayoutRaiz({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fonteDisplay.variable} ${fonteTexto.variable} ${fonteMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
