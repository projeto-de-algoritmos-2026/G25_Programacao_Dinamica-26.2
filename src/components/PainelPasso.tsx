import type { Passo } from '@/lib/passos';
import estilos from './PainelPasso.module.css';

export function PainelPasso({ passo }: { passo: Passo }) {
  const c = passo.comparacao;
  const j = passo.j;
  return (
    <div className={estilos.painel} aria-live="polite">
      {/* key reinicia a animacao a cada passo sem recriar a regiao aria-live */}
      <div key={passo.titulo} className={estilos.conteudo}>
        <h3 className={estilos.titulo}>{passo.titulo}</h3>
        <p className={estilos.explicacao}>{passo.explicacao}</p>
        {c && j !== null && (
          <>
            <p className={estilos.recorrencia}>
              OPT({j}) = max( v({j}) + OPT(p({j})) , OPT({j - 1}) )
            </p>
            <div className={estilos.duelo}>
              <div className={estilos.opcao} data-vence={c.vencedor === 'incluir' || undefined}>
                <span className={estilos.cabeca}>
                  <span className={estilos.rotulo}>Ir na festa {j}</span>
                  {c.vencedor === 'incluir' && <span className={estilos.vence}>vence</span>}
                </span>
                <span className={estilos.formula}>
                  v({j}) + OPT(p({j}))
                  <br />= {c.valor} + OPT({c.pj})
                  <br />= {c.valor} + {c.optPj}
                </span>
                <strong className={estilos.numero}>{c.incluir}</strong>
              </div>
              <span className={estilos.contra} aria-hidden="true">
                ou
              </span>
              <div className={estilos.opcao} data-vence={c.vencedor === 'pular' || undefined}>
                <span className={estilos.cabeca}>
                  <span className={estilos.rotulo}>Pular a festa {j}</span>
                  {c.vencedor === 'pular' && <span className={estilos.vence}>vence</span>}
                </span>
                <span className={estilos.formula}>OPT({j - 1})</span>
                <strong className={estilos.numero}>{c.pular}</strong>
              </div>
            </div>
            <p className={estilos.conclusao}>
              OPT({j}) = max({c.incluir}, {c.pular}) = <strong>{Math.max(c.incluir, c.pular)}</strong>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
