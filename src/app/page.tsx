'use client';

import { useRef, useState } from 'react';
import { FormularioFesta } from '@/components/FormularioFesta';
import { ListaFestas } from '@/components/ListaFestas';
import { FESTAS_EXEMPLO, LIMITE_FESTAS, type Festa } from '@/lib/festas';
import estilos from './page.module.css';

export default function Pagina() {
  const [festas, setFestas] = useState<Festa[]>([...FESTAS_EXEMPLO]);
  const contador = useRef(0);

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
          <button type="button" className={estilos.botaoSecundario} onClick={() => setFestas([...FESTAS_EXEMPLO])}>
            Restaurar exemplo
          </button>
        </div>
        <ListaFestas festas={festas} aoRemover={(id) => setFestas(festas.filter((f) => f.id !== id))} />
        <FormularioFesta
          proximoId={proximoId}
          aoAdicionar={(festa) => setFestas([...festas, festa])}
          bloqueado={festas.length >= LIMITE_FESTAS}
        />
      </section>
    </main>
  );
}
