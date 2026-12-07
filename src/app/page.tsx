'use client';

import { useMemo, useRef, useState } from 'react';
import { Controles } from '@/components/Controles';
import { FormularioFesta } from '@/components/FormularioFesta';
import { LinhaDoTempo } from '@/components/LinhaDoTempo';
import { ListaFestas } from '@/components/ListaFestas';
import { PainelPasso } from '@/components/PainelPasso';
import { Resultado } from '@/components/Resultado';
import { TabelaM } from '@/components/TabelaM';
import { FESTAS_EXEMPLO, LIMITE_FESTAS, type Festa } from '@/lib/festas';
import { gerarPassos } from '@/lib/passos';
import { resolverWIS } from '@/lib/wis';
import estilos from './page.module.css';

export default function Pagina() {
  const [festas, setFestas] = useState<Festa[]>([...FESTAS_EXEMPLO]);
  const [indice, setIndice] = useState(0);
  const contador = useRef(0);

  const resolucao = useMemo(() => resolverWIS(festas), [festas]);
  const passos = useMemo(() => gerarPassos(festas), [festas]);
  const passo = passos[Math.min(indice, passos.length - 1)];

  // Toda mudanca na lista recomeca a execucao do passo 1.
  const mudarFestas = (novas: Festa[]) => {
    setFestas(novas);
    setIndice(0);
  };

  const proximoId = () => `nova-${++contador.current}`;

  return (
    <main className={estilos.pagina}>
      <header className={estilos.cabecalho}>
        <p className={estilos.etiqueta}>Programação dinâmica · Weighted Interval Scheduling</p>
        <h1 className={estilos.titulo}>Rolê Ótimo</h1>
        <p className={estilos.subtitulo}>
          Muitas festas, uma noite só. Cada festa tem horário de início, de fim e um valor. O algoritmo escolhe as que não
          batem horário e somam o maior valor possível.
        </p>
      </header>

      <section className={estilos.secao} aria-labelledby="titulo-festas">
        <div className={estilos.secaoTopo}>
          <h2 id="titulo-festas">
            <span className={estilos.numeroSecao}>01</span> As festas da noite
          </h2>
          <button type="button" className={estilos.botaoSecundario} onClick={() => mudarFestas([...FESTAS_EXEMPLO])}>
            Restaurar exemplo
          </button>
        </div>
        <ListaFestas festas={festas} aoRemover={(id) => mudarFestas(festas.filter((f) => f.id !== id))} />
        <FormularioFesta
          proximoId={proximoId}
          aoAdicionar={(festa) => mudarFestas([...festas, festa])}
          bloqueado={festas.length >= LIMITE_FESTAS}
        />
      </section>

      <section className={estilos.secao} aria-labelledby="titulo-execucao">
        <div className={estilos.secaoTopo}>
          <h2 id="titulo-execucao">
            <span className={estilos.numeroSecao}>02</span> O algoritmo, passo a passo
          </h2>
        </div>
        {passo ? (
          <>
            <Controles
              indice={Math.min(indice, passos.length - 1)}
              total={passos.length}
              irPara={(i) => setIndice(Math.max(0, Math.min(i, passos.length - 1)))}
            />
            <PainelPasso passo={passo} />
            <div className={estilos.palco}>
              <LinhaDoTempo festas={passo.ordenada ? resolucao.ordenadas : festas} passo={passo} />
              <TabelaM ordenadas={resolucao.ordenadas} p={resolucao.p} M={resolucao.M} passo={passo} />
            </div>
            {passo.tipo === 'fim' && <Resultado escolhidas={resolucao.escolhidas} total={resolucao.total} />}
          </>
        ) : (
          <p className={estilos.vazio}>Adicione pelo menos uma festa para rodar o algoritmo.</p>
        )}
      </section>
    </main>
  );
}
