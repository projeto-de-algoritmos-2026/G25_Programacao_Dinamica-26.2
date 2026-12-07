import type { Festa } from '@/lib/festas';
import { formatarHorario } from '@/lib/tempo';
import estilos from './Resultado.module.css';

export function Resultado({ escolhidas, total }: { escolhidas: readonly Festa[]; total: number }) {
  return (
    <section className={estilos.resultado} aria-labelledby="titulo-resultado">
      <div className={estilos.topo}>
        <h2 id="titulo-resultado">Seu rolê ótimo</h2>
        <p className={estilos.total}>
          valor total <strong>{total}</strong>
        </p>
      </div>
      <ol className={estilos.roteiro}>
        {escolhidas.map((festa) => (
          <li key={festa.id}>
            <span className={estilos.horario}>
              {formatarHorario(festa.inicio)} às {formatarHorario(festa.fim)}
            </span>
            <span className={estilos.nome}>{festa.nome}</span>
            <span className={estilos.valor}>+{festa.valor}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
