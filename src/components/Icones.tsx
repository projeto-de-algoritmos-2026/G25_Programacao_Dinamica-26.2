// Icones em SVG inline (traco 2px, herdam a cor do texto).
// Sempre usados dentro de botoes com aria-label; aqui ficam ocultos do leitor de tela.
import type { ReactNode } from 'react';

function Icone({ children, tamanho = 20 }: { children: ReactNode; tamanho?: number }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

type P = { tamanho?: number };

export const IconeRecarregar = (p: P) => (
  <Icone {...p}>
    <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
    <path d="M3 3v5h5" />
  </Icone>
);

export const IconeLixeira = (p: P) => (
  <Icone {...p}>
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6M14 11v6" />
  </Icone>
);

export const IconeMais = (p: P) => (
  <Icone {...p}>
    <path d="M12 5v14M5 12h14" />
  </Icone>
);

export const IconeInicio = (p: P) => (
  <Icone {...p}>
    <path d="M19 20L9 12l10-8v16z" />
    <path d="M5 19V5" />
  </Icone>
);

export const IconeAnterior = (p: P) => (
  <Icone {...p}>
    <path d="M15 18l-6-6 6-6" />
  </Icone>
);

export const IconeProximo = (p: P) => (
  <Icone {...p}>
    <path d="M9 18l6-6-6-6" />
  </Icone>
);

export const IconeFim = (p: P) => (
  <Icone {...p}>
    <path d="M5 4l10 8-10 8V4z" />
    <path d="M19 5v14" />
  </Icone>
);
