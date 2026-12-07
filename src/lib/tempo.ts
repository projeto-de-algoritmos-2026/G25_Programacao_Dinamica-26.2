// A "noite" vai do meio-dia ate 11:59 do dia seguinte.
// Horarios antes do meio-dia contam como madrugada (dia seguinte).
const MINUTOS_DIA = 24 * 60;
const MEIO_DIA = 12 * 60;

export function horarioParaMinutos(texto: string): number | null {
  const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(texto);
  if (!m) return null;
  const minutos = Number(m[1]) * 60 + Number(m[2]);
  return minutos < MEIO_DIA ? minutos + MINUTOS_DIA : minutos;
}

export function minutosParaCampo(minutos: number): string {
  const noDia = minutos % MINUTOS_DIA;
  const h = Math.floor(noDia / 60);
  const min = noDia % 60;
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

export function formatarHorario(minutos: number): string {
  const texto = minutosParaCampo(minutos);
  return minutos >= MINUTOS_DIA ? `${texto} (+1)` : texto;
}
