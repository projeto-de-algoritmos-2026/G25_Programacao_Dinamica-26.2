import { describe, expect, it } from 'vitest';
import type { Festa } from './festas';
import { FESTAS_EXEMPLO } from './festas';
import { calcularM, calcularP, ordenarPorFim, reconstruir, resolverWIS } from './wis';

const f = (id: string, inicio: number, fim: number, valor: number): Festa => ({ id, nome: id, inicio, fim, valor });

// Exemplo classico (Kleinberg e Tardos, fig. 6.2): p = [0, 0, 0, 1, 0, 3, 3]
const classico = [
  f('a', 0, 4, 2),
  f('b', 1, 6, 4),
  f('c', 5, 7, 4),
  f('d', 2, 9, 7),
  f('e', 8, 10, 2),
  f('f', 8, 11, 1),
];

function forcaBruta(festas: Festa[]): number {
  let melhor = 0;
  for (let mascara = 0; mascara < 1 << festas.length; mascara++) {
    const escolhidas = festas.filter((_, i) => mascara & (1 << i)).sort((x, y) => x.inicio - y.inicio);
    const compativel = escolhidas.every((festa, i) => i === 0 || escolhidas[i - 1].fim <= festa.inicio);
    if (compativel) melhor = Math.max(melhor, escolhidas.reduce((s, x) => s + x.valor, 0));
  }
  return melhor;
}

function aleatorio(semente: number) {
  let s = semente;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

describe('ordenarPorFim', () => {
  it('ordena por fim, depois inicio, sem alterar a entrada', () => {
    const entrada = [f('x', 3, 9, 1), f('y', 1, 5, 1), f('z', 0, 5, 1)];
    expect(ordenarPorFim(entrada).map((x) => x.id)).toEqual(['z', 'y', 'x']);
    expect(entrada[0].id).toBe('x');
  });
});

describe('calcularP', () => {
  it('reproduz o exemplo classico', () => {
    expect(calcularP(ordenarPorFim(classico))).toEqual([0, 0, 0, 1, 0, 3, 3]);
  });

  it('considera compativel quem termina exatamente quando a outra comeca', () => {
    expect(calcularP([f('a', 0, 5, 1), f('b', 5, 8, 1)])).toEqual([0, 0, 1]);
  });
});

describe('calcularM e reconstruir', () => {
  it('reproduz o exemplo classico', () => {
    const ordenadas = ordenarPorFim(classico);
    const p = calcularP(ordenadas);
    const M = calcularM(ordenadas, p);
    expect(M).toEqual([0, 2, 4, 6, 7, 8, 8]);
    expect(reconstruir(ordenadas, p, M)).toEqual([1, 3, 5]);
  });

  it('lista vazia vale zero', () => {
    expect(resolverWIS([])).toMatchObject({ total: 0, escolhidas: [], M: [0] });
  });
});

describe('resolverWIS', () => {
  it('bate com a forca bruta em 200 casos aleatorios', () => {
    const rand = aleatorio(42);
    for (let caso = 0; caso < 200; caso++) {
      const n = 1 + Math.floor(rand() * 10);
      const festas = Array.from({ length: n }, (_, i) => {
        const inicio = Math.floor(rand() * 20);
        return f(`f${i}`, inicio, inicio + 1 + Math.floor(rand() * 8), 1 + Math.floor(rand() * 10));
      });
      const r = resolverWIS(festas);
      expect(r.total).toBe(forcaBruta(festas));
      expect(r.escolhidas.reduce((s, x) => s + x.valor, 0)).toBe(r.total);
      r.escolhidas.forEach((festa, i) => {
        if (i > 0) expect(r.escolhidas[i - 1].fim).toBeLessThanOrEqual(festa.inicio);
      });
    }
  });

  it('resolve o exemplo das festas', () => {
    const r = resolverWIS([...FESTAS_EXEMPLO]);
    expect(r.total).toBe(forcaBruta([...FESTAS_EXEMPLO]));
  });
});
