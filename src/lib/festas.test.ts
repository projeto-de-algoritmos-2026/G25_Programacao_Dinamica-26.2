import { describe, expect, it } from 'vitest';
import { FESTAS_EXEMPLO, LIMITE_FESTAS, VALOR_MAXIMO, VALOR_MINIMO, validarFesta } from './festas';

describe('FESTAS_EXEMPLO', () => {
  it('tem 8 festas validas com ids unicos', () => {
    expect(FESTAS_EXEMPLO).toHaveLength(8);
    expect(new Set(FESTAS_EXEMPLO.map((f) => f.id)).size).toBe(8);
    for (const f of FESTAS_EXEMPLO) {
      expect(f.fim).toBeGreaterThan(f.inicio);
      expect(f.valor).toBeGreaterThan(0);
    }
  });
});

describe('validarFesta', () => {
  const base = { nome: 'Churras da Atlética', inicio: '15:00', fim: '19:00', valor: '6' };

  it('cria a festa quando os dados sao validos', () => {
    const r = validarFesta(base, 'n1');
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.festa).toEqual({ id: 'n1', nome: 'Churras da Atlética', inicio: 900, fim: 1140, valor: 6 });
  });

  it('aceita festa que vira a noite', () => {
    const r = validarFesta({ ...base, inicio: '23:00', fim: '03:00' }, 'n2');
    expect(r.ok && r.festa.fim).toBe(1620);
  });

  it('aponta erro em cada campo invalido', () => {
    const r = validarFesta({ nome: '  ', inicio: '', fim: '18:00', valor: '0' }, 'n3');
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(Object.keys(r.erros).sort()).toEqual(['inicio', 'nome', 'valor']);
    }
  });

  it('recusa fim antes ou igual ao inicio', () => {
    const r = validarFesta({ ...base, inicio: '20:00', fim: '20:00' }, 'n4');
    expect(!r.ok && r.erros.fim).toBeTruthy();
  });

  it('recusa nome longo e valor nao inteiro ou fora de 1 a 20', () => {
    const longo = validarFesta({ ...base, nome: 'x'.repeat(41) }, 'n5');
    expect(!longo.ok && longo.erros.nome).toBeTruthy();
    expect(validarFesta({ ...base, valor: '2.5' }, 'n6').ok).toBe(false);
    expect(validarFesta({ ...base, valor: '21' }, 'n7').ok).toBe(false);
    expect(validarFesta({ ...base, valor: '20' }, 'n8').ok).toBe(true);
    expect([VALOR_MINIMO, VALOR_MAXIMO]).toEqual([1, 20]);
  });

  it('expoe o limite de festas', () => {
    expect(LIMITE_FESTAS).toBe(20);
  });
});
