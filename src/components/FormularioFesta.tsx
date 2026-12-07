'use client';

import { useState, type CSSProperties, type FormEvent } from 'react';
import { TAMANHO_MAXIMO_NOME, VALOR_MAXIMO, VALOR_MINIMO, validarFesta, type DadosFesta, type ErrosFesta, type Festa } from '@/lib/festas';
import { IconeMais } from './Icones';
import estilos from './FormularioFesta.module.css';

const VAZIO: DadosFesta = { nome: '', inicio: '', fim: '', valor: String(VALOR_MINIMO) };

type Props = {
  proximoId: () => string;
  aoAdicionar: (festa: Festa) => void;
  bloqueado: boolean;
};

export function FormularioFesta({ proximoId, aoAdicionar, bloqueado }: Props) {
  const [dados, setDados] = useState<DadosFesta>(VAZIO);
  const [erros, setErros] = useState<ErrosFesta>({});

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    const resultado = validarFesta(dados, proximoId());
    if (!resultado.ok) {
      setErros(resultado.erros);
      return;
    }
    aoAdicionar(resultado.festa);
    setDados(VAZIO);
    setErros({});
  }

  const campo = (chave: keyof DadosFesta, rotulo: string, props: Record<string, unknown>) => (
    <div className={`${estilos.campo} ${estilos[chave]}`}>
      <label htmlFor={`festa-${chave}`}>{rotulo}</label>
      <input
        id={`festa-${chave}`}
        value={dados[chave]}
        onChange={(e) => setDados({ ...dados, [chave]: e.target.value })}
        aria-invalid={erros[chave] ? true : undefined}
        aria-describedby={erros[chave] ? `erro-${chave}` : undefined}
        disabled={bloqueado}
        {...props}
      />
      {erros[chave] && (
        <span id={`erro-${chave}`} className={estilos.erro}>
          {erros[chave]}
        </span>
      )}
    </div>
  );

  return (
    <form className={estilos.formulario} onSubmit={enviar} noValidate aria-label="Adicionar festa">
      {campo('nome', 'Nome da festa', { type: 'text', maxLength: TAMANHO_MAXIMO_NOME, placeholder: 'Ex.: Churras da Atlética' })}
      {campo('inicio', 'Início', { type: 'time' })}
      {campo('fim', 'Fim', { type: 'time' })}
      <div className={`${estilos.campo} ${estilos.valor}`}>
        <label htmlFor="festa-valor">Valor</label>
        <div className={estilos.deslizador}>
          <input
            id="festa-valor"
            type="range"
            min={VALOR_MINIMO}
            max={VALOR_MAXIMO}
            step={1}
            value={dados.valor}
            onChange={(e) => setDados({ ...dados, valor: e.target.value })}
            disabled={bloqueado}
            style={{ '--preenchido': `${((Number(dados.valor) - VALOR_MINIMO) / (VALOR_MAXIMO - VALOR_MINIMO)) * 100}%` } as CSSProperties}
          />
          <output htmlFor="festa-valor" className={estilos.leitura} aria-hidden="true">
            {dados.valor}
          </output>
        </div>
        {erros.valor && <span className={estilos.erro}>{erros.valor}</span>}
      </div>
      <button type="submit" className={estilos.botao} disabled={bloqueado} aria-label="Adicionar festa" title="Adicionar festa">
        <IconeMais tamanho={24} />
      </button>
      {bloqueado && <p className={estilos.aviso}>Limite de festas atingido. Remova uma para adicionar outra.</p>}
    </form>
  );
}
