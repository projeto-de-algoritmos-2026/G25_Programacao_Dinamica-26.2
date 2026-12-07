import { horarioParaMinutos } from './tempo';

export type Festa = {
  id: string;
  nome: string;
  inicio: number; // minutos (ver tempo.ts)
  fim: number;
  valor: number;
};

export type DadosFesta = { nome: string; inicio: string; fim: string; valor: string };
export type ErrosFesta = Partial<Record<keyof DadosFesta, string>>;
export type ResultadoValidacao = { ok: true; festa: Festa } | { ok: false; erros: ErrosFesta };

export const LIMITE_FESTAS = 20;
export const VALOR_MINIMO = 1;
export const VALOR_MAXIMO = 20;
export const TAMANHO_MAXIMO_NOME = 40;

function festa(id: string, nome: string, inicio: string, fim: string, valor: number): Festa {
  return { id, nome, inicio: horarioParaMinutos(inicio)!, fim: horarioParaMinutos(fim)!, valor };
}

export const FESTAS_EXEMPLO: readonly Festa[] = [
  festa('f1', 'Churras da Atlética', '14:00', '18:00', 5),
  festa('f2', 'Happy hour do CA', '17:00', '19:00', 3),
  festa('f3', 'Sarau no Minhocão', '18:00', '20:00', 4),
  festa('f4', 'Karaokê da Computação', '19:00', '22:00', 4),
  festa('f5', 'Calourada da Engenharia', '20:00', '02:00', 9),
  festa('f6', 'Festa à fantasia do DCE', '22:00', '03:00', 7),
  festa('f7', 'Open bar da Medicina', '23:00', '04:00', 8),
  festa('f8', 'After no apê da galera', '02:00', '06:00', 6),
];

export function validarFesta(dados: DadosFesta, id: string): ResultadoValidacao {
  const erros: ErrosFesta = {};
  const nome = dados.nome.trim();
  if (!nome) erros.nome = 'Dê um nome para a festa.';
  else if (nome.length > TAMANHO_MAXIMO_NOME) erros.nome = `Use no máximo ${TAMANHO_MAXIMO_NOME} caracteres.`;

  const inicio = horarioParaMinutos(dados.inicio);
  const fim = horarioParaMinutos(dados.fim);
  if (inicio === null) erros.inicio = 'Informe o horário de início.';
  if (fim === null) erros.fim = 'Informe o horário de fim.';
  else if (inicio !== null && fim <= inicio) erros.fim = 'O fim precisa ser depois do início.';

  const valor = Number(dados.valor);
  if (!/^\d+$/.test(dados.valor.trim()) || valor < VALOR_MINIMO || valor > VALOR_MAXIMO) {
    erros.valor = `O valor é um número inteiro de ${VALOR_MINIMO} a ${VALOR_MAXIMO}.`;
  }

  if (Object.keys(erros).length > 0) return { ok: false, erros };
  return { ok: true, festa: { id, nome, inicio: inicio!, fim: fim!, valor } };
}
