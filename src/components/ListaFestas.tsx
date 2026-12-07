import type { Festa } from '@/lib/festas';
import { formatarHorario } from '@/lib/tempo';
import { IconeLixeira } from './Icones';
import estilos from './ListaFestas.module.css';

type Props = {
  festas: readonly Festa[];
  aoRemover: (id: string) => void;
};

export function ListaFestas({ festas, aoRemover }: Props) {
  if (festas.length === 0) {
    return <p className={estilos.vazio}>Nenhuma festa na lista. Adicione uma ou restaure o exemplo.</p>;
  }

  return (
    <div className={estilos.rolagem}>
      <table className={estilos.tabela}>
        <caption className="somente-leitor">Festas cadastradas, na ordem em que foram adicionadas</caption>
        <thead>
          <tr>
            <th scope="col">Festa</th>
            <th scope="col">Início</th>
            <th scope="col">Fim</th>
            <th scope="col">Valor</th>
            <th scope="col">
              <span className="somente-leitor">Ações</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {festas.map((festa) => (
            <tr key={festa.id}>
              <th scope="row">{festa.nome}</th>
              <td className={estilos.numero}>{formatarHorario(festa.inicio)}</td>
              <td className={estilos.numero}>{formatarHorario(festa.fim)}</td>
              <td className={`${estilos.numero} ${estilos.valor}`}>{festa.valor}</td>
              <td>
                <button
                  type="button"
                  className={`botao-icone ${estilos.remover}`}
                  onClick={() => aoRemover(festa.id)}
                  aria-label={`Remover ${festa.nome}`}
                  title="Remover"
                >
                  <IconeLixeira />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
