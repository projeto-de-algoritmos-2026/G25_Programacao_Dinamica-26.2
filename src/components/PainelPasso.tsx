import type { Passo } from '@/lib/passos';
import estilos from './PainelPasso.module.css';

const FASE: Record<Passo['tipo'], string> = {
  inicio: 'Entrada',
  ordenar: 'Preparação',
  p: 'Preparação',
  m: 'Programação dinâmica',
  volta: 'Reconstrução',
  fim: 'Resultado',
};

export function PainelPasso({ passo }: { passo: Passo }) {
  const c = passo.comparacao;
  return (
    <div className={estilos.painel} aria-live="polite">
      <p className={estilos.fase}>{FASE[passo.tipo]}</p>
      <h3 className={estilos.titulo}>{passo.titulo}</h3>
      <p className={estilos.explicacao}>{passo.explicacao}</p>
      {c && (
        <div className={estilos.duelo}>
          <div className={estilos.opcao} data-vence={c.vencedor === 'incluir' || undefined}>
            <span className={estilos.cabeca}>
              <span className={estilos.rotulo}>Ir na festa j</span>
              {c.vencedor === 'incluir' && <span className={estilos.vence}>vence</span>}
            </span>
            <span className={estilos.formula}>v<sub>j</sub> + M[p(j)]</span>
            <strong className={estilos.numero}>{c.incluir}</strong>
          </div>
          <span className={estilos.contra} aria-hidden="true">
            ou
          </span>
          <div className={estilos.opcao} data-vence={c.vencedor === 'pular' || undefined}>
            <span className={estilos.cabeca}>
              <span className={estilos.rotulo}>Pular a festa j</span>
              {c.vencedor === 'pular' && <span className={estilos.vence}>vence</span>}
            </span>
            <span className={estilos.formula}>M[j-1]</span>
            <strong className={estilos.numero}>{c.pular}</strong>
          </div>
        </div>
      )}
    </div>
  );
}
