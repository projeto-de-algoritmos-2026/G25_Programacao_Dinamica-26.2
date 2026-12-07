// Transforma a execucao do WIS em uma lista de passos para a tela.
// Avancar e voltar viram apenas mudar o indice do passo atual.
import type { Festa } from './festas';
import { formatarHorario } from './tempo';
import { resolverWIS } from './wis';

export type TipoPasso = 'inicio' | 'ordenar' | 'p' | 'm' | 'volta' | 'fim';

// valor = v(j); optPj = OPT(p(j)). Guardados para a tela montar a conta completa.
export type Comparacao = {
  incluir: number;
  pular: number;
  vencedor: 'incluir' | 'pular';
  valor: number;
  pj: number;
  optPj: number;
};

export type Passo = {
  tipo: TipoPasso;
  titulo: string;
  explicacao: string;
  ordenada: boolean;
  j: number | null; // festa em foco (indice 1..n na ordem por fim)
  pj: number | null; // p(j) destacado
  pCalculados: number;
  mCalculados: number;
  comparacao: Comparacao | null;
  escolhidas: number[];
  descartadas: number[];
};

export function gerarPassos(festas: readonly Festa[]): Passo[] {
  if (festas.length === 0) return [];
  const { ordenadas, p, M } = resolverWIS(festas);
  const n = ordenadas.length;
  const nome = (j: number) => `"${ordenadas[j - 1].nome}"`;
  const comparar = (j: number): Comparacao => {
    const valor = ordenadas[j - 1].valor;
    const incluir = valor + M[p[j]];
    const pular = M[j - 1];
    return { incluir, pular, vencedor: incluir >= pular ? 'incluir' : 'pular', valor, pj: p[j], optPj: M[p[j]] };
  };

  const base: Passo = {
    tipo: 'inicio',
    titulo: 'As festas da noite',
    explicacao: `Você tem ${n} festa${n > 1 ? 's' : ''} na lista. Cada uma tem início, fim e um valor (o quanto vale a pena ir). Não dá para estar em duas ao mesmo tempo: qual combinação soma mais valor?`,
    ordenada: false,
    j: null,
    pj: null,
    pCalculados: 0,
    mCalculados: 0,
    comparacao: null,
    escolhidas: [],
    descartadas: [],
  };
  const passos: Passo[] = [base];
  let atual = base;
  const adicionar = (mudancas: Partial<Passo>) => {
    atual = { ...atual, j: null, pj: null, comparacao: null, ...mudancas };
    passos.push(atual);
  };

  adicionar({
    tipo: 'ordenar',
    titulo: 'Ordenar pelo horário de fim',
    explicacao:
      'Primeiro ordenamos as festas pelo horário em que terminam. Assim, as festas compatíveis com a festa j ficam todas antes dela na lista.',
    ordenada: true,
  });

  for (let j = 1; j <= n; j++) {
    const i = p[j];
    const inicioJ = formatarHorario(ordenadas[j - 1].inicio);
    const explicacao =
      i > 0
        ? `p(${j}) = ${i}: ${nome(i)} termina às ${formatarHorario(ordenadas[i - 1].fim)}, antes de ${nome(j)} começar às ${inicioJ}. É a última festa da lista que não bate horário com ela.`
        : `p(${j}) = 0: nenhuma festa anterior termina até ${inicioJ}, quando ${nome(j)} começa.`;
    adicionar({ tipo: 'p', titulo: `Calcular p(${j})`, explicacao, j, pj: i, pCalculados: j });
  }

  for (let j = 1; j <= n; j++) {
    const c = comparar(j);
    const v = ordenadas[j - 1].valor;
    const decisao = c.vencedor === 'incluir' ? 'Ir na festa vale mais' : 'Pular a festa vale mais';
    adicionar({
      tipo: 'm',
      titulo: `Calcular OPT(${j})`,
      explicacao: `Ir em ${nome(j)} soma v(${j}) = ${v} com o melhor rolê até p(${j}) = ${p[j]}. Pular mantém o melhor rolê até a festa ${j - 1}. ${decisao}, então OPT(${j}) = ${M[j]}.`,
      j,
      pj: p[j],
      mCalculados: j,
      comparacao: c,
    });
  }

  let j = n;
  while (j > 0) {
    const c = comparar(j);
    if (c.vencedor === 'incluir') {
      const puladas = range(p[j] + 1, j - 1);
      adicionar({
        tipo: 'volta',
        titulo: `Reconstruir: j = ${j}`,
        explicacao: `Em j = ${j}, ir (${c.incluir}) é pelo menos tão bom quanto pular (${c.pular}): ${nome(j)} entra no rolê. Seguimos para p(${j}) = ${p[j]}.`,
        j,
        pj: p[j],
        comparacao: c,
        escolhidas: [...atual.escolhidas, j],
        descartadas: [...atual.descartadas, ...puladas],
      });
      j = p[j];
    } else {
      adicionar({
        tipo: 'volta',
        titulo: `Reconstruir: j = ${j}`,
        explicacao: `Em j = ${j}, pular (${c.pular}) vale mais que ir (${c.incluir}): ${nome(j)} fica de fora. Seguimos para j = ${j - 1}.`,
        j,
        comparacao: c,
        descartadas: [...atual.descartadas, j],
      });
      j -= 1;
    }
  }

  const escolhidas = [...atual.escolhidas].sort((a, b) => a - b);
  adicionar({
    tipo: 'fim',
    titulo: 'Rolê ótimo',
    explicacao: `Melhor noite possível: ${escolhidas.length} festa${escolhidas.length > 1 ? 's' : ''}, valor total ${M[n]}. Nenhuma outra combinação sem conflito de horário soma mais.`,
    escolhidas,
    descartadas: range(1, n).filter((k) => !escolhidas.includes(k)),
  });

  return passos;
}

function range(de: number, ate: number): number[] {
  const r: number[] = [];
  for (let k = de; k <= ate; k++) r.push(k);
  return r;
}

export type Situacao = 'foco' | 'pj' | 'escolhida' | 'descartada' | null;

export function situacaoFesta(passo: Passo, j: number): Situacao {
  if (!passo.ordenada) return null;
  if (passo.j === j) return 'foco';
  if (passo.pj === j && passo.pj > 0) return 'pj';
  if (passo.escolhidas.includes(j)) return 'escolhida';
  if (passo.descartadas.includes(j)) return 'descartada';
  return null;
}

export const ROTULO_SITUACAO: Record<Exclude<Situacao, null>, string> = {
  foco: 'festa j',
  pj: 'p(j)',
  escolhida: 'vai',
  descartada: 'fora',
};
