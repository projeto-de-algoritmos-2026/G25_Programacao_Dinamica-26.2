import type { Festa } from '@/lib/festas';
import { ROTULO_SITUACAO, situacaoFesta, type Passo } from '@/lib/passos';
import { minutosParaCampo } from '@/lib/tempo';
import estilos from './LinhaDoTempo.module.css';

type Props = {
  festas: readonly Festa[]; // ja na ordem a exibir
  passo: Passo;
};

export function LinhaDoTempo({ festas, passo }: Props) {
  const inicio = Math.floor(Math.min(...festas.map((f) => f.inicio)) / 60) * 60;
  const fim = Math.ceil(Math.max(...festas.map((f) => f.fim)) / 60) * 60;
  const total = Math.max(fim - inicio, 60);
  const passoHoras = total > 16 * 60 ? 2 : 1;
  const marcas: number[] = [];
  for (let t = inicio; t <= fim; t += passoHoras * 60) marcas.push(t);
  const posicao = (minutos: number) => `${((minutos - inicio) / total) * 100}%`;

  return (
    <figure className={estilos.figura}>
      <figcaption className={estilos.legenda}>
        {passo.ordenada ? 'Festas ordenadas pelo horário de fim' : 'Festas na ordem em que foram cadastradas'}
      </figcaption>
      <div className={estilos.grade}>
        <div className={estilos.regua} aria-hidden="true">
          {marcas.map((t) => (
            <span key={t} style={{ left: posicao(t) }}>
              {minutosParaCampo(t).slice(0, 2)}h
            </span>
          ))}
        </div>
        <ol className={estilos.linhas}>
          {festas.map((festa, i) => {
            const j = i + 1;
            const situacao = situacaoFesta(passo, j);
            return (
              <li key={festa.id} className={estilos.linha}>
                <span className={estilos.rotulo}>
                  {passo.ordenada && <span className={estilos.indice}>{j}</span>}
                  {festa.nome}
                </span>
                <span className={estilos.trilho}>
                  {marcas.map((t) => (
                    <span key={t} className={estilos.guia} style={{ left: posicao(t) }} aria-hidden="true" />
                  ))}
                  <span
                    className={estilos.barra}
                    data-situacao={situacao ?? undefined}
                    style={{ left: posicao(festa.inicio), width: `calc(${posicao(festa.fim)} - ${posicao(festa.inicio)})` }}
                  >
                    <span className={estilos.valor}>v={festa.valor}</span>
                    {situacao && <span className={estilos.selo}>{ROTULO_SITUACAO[situacao]}</span>}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}
