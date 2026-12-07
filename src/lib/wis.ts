// Weighted Interval Scheduling (Kleinberg e Tardos, secao 6.1).
// Indices 1..n, como no livro: posicao 0 dos vetores p e M e o caso base.
import type { Festa } from './festas';

export function ordenarPorFim(festas: readonly Festa[]): Festa[] {
  return [...festas].sort(
    (a, b) => a.fim - b.fim || a.inicio - b.inicio || a.nome.localeCompare(b.nome) || a.id.localeCompare(b.id),
  );
}

// p[j] = maior i < j com fim_i <= inicio_j (0 se nenhuma). Busca binaria: O(n log n).
export function calcularP(ordenadas: readonly Festa[]): number[] {
  const p = [0];
  for (let j = 1; j <= ordenadas.length; j++) {
    const inicio = ordenadas[j - 1].inicio;
    let baixo = 1;
    let alto = j - 1;
    let resposta = 0;
    while (baixo <= alto) {
      const meio = (baixo + alto) >> 1;
      if (ordenadas[meio - 1].fim <= inicio) {
        resposta = meio;
        baixo = meio + 1;
      } else {
        alto = meio - 1;
      }
    }
    p.push(resposta);
  }
  return p;
}

// M[j] = max(v_j + M[p(j)], M[j-1]), com M[0] = 0.
export function calcularM(ordenadas: readonly Festa[], p: readonly number[]): number[] {
  const M = [0];
  for (let j = 1; j <= ordenadas.length; j++) {
    M.push(Math.max(ordenadas[j - 1].valor + M[p[j]], M[j - 1]));
  }
  return M;
}

export function incluirVence(ordenadas: readonly Festa[], p: readonly number[], M: readonly number[], j: number) {
  return ordenadas[j - 1].valor + M[p[j]] >= M[j - 1];
}

// Volta de n ate 1 escolhendo a festa j quando incluir vence. Devolve indices em ordem crescente.
export function reconstruir(ordenadas: readonly Festa[], p: readonly number[], M: readonly number[]): number[] {
  const escolhidas: number[] = [];
  let j = ordenadas.length;
  while (j > 0) {
    if (incluirVence(ordenadas, p, M, j)) {
      escolhidas.push(j);
      j = p[j];
    } else {
      j -= 1;
    }
  }
  return escolhidas.reverse();
}

export function resolverWIS(festas: readonly Festa[]) {
  const ordenadas = ordenarPorFim(festas);
  const p = calcularP(ordenadas);
  const M = calcularM(ordenadas, p);
  const indices = reconstruir(ordenadas, p, M);
  return {
    ordenadas,
    p,
    M,
    indices,
    escolhidas: indices.map((j) => ordenadas[j - 1]),
    total: M[ordenadas.length],
  };
}
