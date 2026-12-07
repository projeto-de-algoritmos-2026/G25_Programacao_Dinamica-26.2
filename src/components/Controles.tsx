import type { ReactNode } from 'react';
import { IconeAnterior, IconeFim, IconeInicio, IconeProximo } from './Icones';
import estilos from './Controles.module.css';

type Props = {
  indice: number;
  total: number;
  irPara: (indice: number) => void;
};

export function Controles({ indice, total, irPara }: Props) {
  const noInicio = indice === 0;
  const noFim = indice === total - 1;

  const botao = (rotulo: string, destino: number, desabilitado: boolean, icone: ReactNode, principal = false) => (
    <button
      type="button"
      className={`botao-icone ${principal ? estilos.principal : ''}`}
      onClick={() => irPara(destino)}
      disabled={desabilitado}
      aria-label={rotulo}
      title={rotulo}
    >
      {icone}
    </button>
  );

  return (
    <div className={estilos.controles} role="group" aria-label="Controles da execução">
      {botao('Reiniciar', 0, noInicio, <IconeInicio />)}
      {botao('Voltar', indice - 1, noInicio, <IconeAnterior tamanho={24} />)}
      {botao('Avançar', indice + 1, noFim, <IconeProximo tamanho={28} />, true)}
      {botao('Ir para o fim', total - 1, noFim, <IconeFim />)}
      <span className={estilos.contador}>
        Passo {indice + 1} de {total}
      </span>
      <progress className={estilos.progresso} value={indice + 1} max={total} aria-hidden="true" />
    </div>
  );
}
