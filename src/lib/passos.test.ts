import { describe, expect, it } from 'vitest';
import type { Festa } from './festas';
import { gerarPassos, situacaoFesta } from './passos';
import { resolverWIS } from './wis';

const f = (id: string, inicio: number, fim: number, valor: number): Festa => ({ id, nome: id, inicio, fim, valor });
const classico = [f('a', 0, 4, 2), f('b', 1, 6, 4), f('c', 5, 7, 4), f('d', 2, 9, 7), f('e', 8, 10, 2), f('f', 8, 11, 1)];

describe('gerarPassos', () => {
  it('lista vazia nao gera passos', () => {
    expect(gerarPassos([])).toEqual([]);
  });

  it('segue a ordem inicio, ordenar, p, M, volta, fim', () => {
    const tipos = gerarPassos(classico).map((p) => p.tipo);
    expect(tipos.slice(0, 2)).toEqual(['inicio', 'ordenar']);
    expect(tipos.filter((t) => t === 'p')).toHaveLength(6);
    expect(tipos.filter((t) => t === 'm')).toHaveLength(6);
    expect(tipos.indexOf('m')).toBeGreaterThan(tipos.lastIndexOf('p'));
    expect(tipos.at(-1)).toBe('fim');
  });

  it('cada passo de M mostra a comparacao da recorrencia', () => {
    const passosM = gerarPassos(classico).filter((p) => p.tipo === 'm');
    expect(passosM[2].comparacao).toEqual({ incluir: 6, pular: 4, vencedor: 'incluir', valor: 4, pj: 1, optPj: 2 });
    expect(passosM[5].comparacao).toEqual({ incluir: 7, pular: 8, vencedor: 'pular', valor: 1, pj: 3, optPj: 6 });
    expect(passosM[2].explicacao).toContain('OPT(3) = 6');
    expect(passosM.map((p) => p.mCalculados)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('a volta escolhe as mesmas festas da reconstrucao', () => {
    const passos = gerarPassos(classico);
    const ultimo = passos.at(-1)!;
    expect(ultimo.escolhidas).toEqual(resolverWIS(classico).indices);
    expect([...ultimo.escolhidas, ...ultimo.descartadas].sort()).toEqual([1, 2, 3, 4, 5, 6]);
    expect(ultimo.explicacao).toContain('valor total 8');
  });

  it('p(j) aparece no passo da festa j', () => {
    const passoP3 = gerarPassos(classico).filter((p) => p.tipo === 'p')[2];
    expect(passoP3).toMatchObject({ j: 3, pj: 1, pCalculados: 3 });
    expect(passoP3.explicacao).toContain('p(3) = 1');
  });
});

describe('situacaoFesta', () => {
  it('prioriza foco, depois p(j), depois escolhida e descartada', () => {
    const passos = gerarPassos(classico);
    const passoM5 = passos.filter((p) => p.tipo === 'm')[4];
    expect(situacaoFesta(passoM5, 5)).toBe('foco');
    expect(situacaoFesta(passoM5, 3)).toBe('pj');
    expect(situacaoFesta(passoM5, 1)).toBeNull();
    const ultimo = passos.at(-1)!;
    expect(situacaoFesta(ultimo, 1)).toBe('escolhida');
    expect(situacaoFesta(ultimo, 6)).toBe('descartada');
  });
});
