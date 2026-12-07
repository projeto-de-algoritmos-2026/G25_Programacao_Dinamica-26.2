import { describe, expect, it } from 'vitest';
import { formatarHorario, horarioParaMinutos, minutosParaCampo } from './tempo';

describe('horarioParaMinutos', () => {
  it('converte horarios da tarde e da noite no mesmo dia', () => {
    expect(horarioParaMinutos('12:00')).toBe(720);
    expect(horarioParaMinutos('19:30')).toBe(1170);
  });

  it('trata horarios antes do meio-dia como madrugada do dia seguinte', () => {
    expect(horarioParaMinutos('00:00')).toBe(1440);
    expect(horarioParaMinutos('02:15')).toBe(1575);
    expect(horarioParaMinutos('11:59')).toBe(2159);
  });

  it('retorna null para texto invalido', () => {
    expect(horarioParaMinutos('')).toBeNull();
    expect(horarioParaMinutos('25:00')).toBeNull();
    expect(horarioParaMinutos('10:7')).toBeNull();
  });
});

describe('formatarHorario', () => {
  it('mostra HH:MM e marca o dia seguinte', () => {
    expect(formatarHorario(1170)).toBe('19:30');
    expect(formatarHorario(1575)).toBe('02:15 (+1)');
  });
});

describe('minutosParaCampo', () => {
  it('volta ao formato do input type=time', () => {
    expect(minutosParaCampo(1575)).toBe('02:15');
    expect(minutosParaCampo(720)).toBe('12:00');
  });
});
