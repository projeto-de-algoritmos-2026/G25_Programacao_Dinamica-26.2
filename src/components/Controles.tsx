import estilos from './Controles.module.css';

type Props = {
  indice: number;
  total: number;
  irPara: (indice: number) => void;
};

export function Controles({ indice, total, irPara }: Props) {
  const noInicio = indice === 0;
  const noFim = indice === total - 1;

  return (
    <div className={estilos.controles} role="group" aria-label="Controles da execução">
      <button type="button" className={estilos.botao} onClick={() => irPara(0)} disabled={noInicio}>
        Reiniciar
      </button>
      <button type="button" className={estilos.botao} onClick={() => irPara(indice - 1)} disabled={noInicio}>
        Voltar
      </button>
      <button type="button" className={`${estilos.botao} ${estilos.principal}`} onClick={() => irPara(indice + 1)} disabled={noFim}>
        Avançar
      </button>
      <button type="button" className={estilos.botao} onClick={() => irPara(total - 1)} disabled={noFim}>
        Ir para o fim
      </button>
      <span className={estilos.contador}>
        Passo {indice + 1} de {total}
      </span>
      <progress className={estilos.progresso} value={indice + 1} max={total} aria-hidden="true" />
    </div>
  );
}
