import type { Festa } from '@/lib/festas';
import type { Passo } from '@/lib/passos';
import estilos from './TabelaM.module.css';

type Props = {
  ordenadas: readonly Festa[];
  p: readonly number[];
  M: readonly number[];
  passo: Passo;
};

export function TabelaM({ ordenadas, p, M, passo }: Props) {
  if (!passo.ordenada) {
    return (
      <div className={estilos.caixa}>
        <p className={estilos.espera}>A tabela OPT aparece depois que as festas forem ordenadas pelo fim.</p>
      </div>
    );
  }

  // No passo de OPT(j), destacamos as duas celulas que a recorrencia consulta.
  const consultadas = new Set<number>();
  if (passo.comparacao && passo.j !== null) {
    consultadas.add(p[passo.j]);
    consultadas.add(passo.j - 1);
  }

  const linhas = [0, ...ordenadas.map((_, i) => i + 1)];

  return (
    <div className={estilos.caixa}>
      <table className={estilos.tabela}>
        <caption className={estilos.legenda}>OPT(j): melhor valor usando só as festas 1 a j</caption>
        <thead>
          <tr>
            <th scope="col">j</th>
            <th scope="col">v<sub>j</sub></th>
            <th scope="col">p(j)</th>
            <th scope="col">OPT(j)</th>
          </tr>
        </thead>
        <tbody>
          {linhas.map((j) => {
            const temP = j === 0 || j <= passo.pCalculados;
            const temM = j === 0 || j <= passo.mCalculados;
            const foco = passo.j === j;
            const consultada = consultadas.has(j);
            return (
              <tr key={j} data-foco={foco || undefined}>
                <th scope="row">{j}</th>
                <td>{j === 0 ? '' : ordenadas[j - 1].valor}</td>
                <td><span key={temP ? 'valor' : 'vazio'} className={temP && j > 0 ? estilos.revelar : undefined}>
                    {j === 0 ? '' : temP ? p[j] : '?'}
                  </span></td>
                <td className={estilos.celulaM} data-consultada={consultada || undefined}>
                  <span key={temM ? 'valor' : 'vazio'} className={temM && j > 0 ? estilos.revelar : undefined}>
                    {temM ? M[j] : '?'}
                  </span>
                  {consultada && <span className="somente-leitor"> (consultada neste passo)</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
