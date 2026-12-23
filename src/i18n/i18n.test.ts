import { describe, expect, it } from 'vitest';
import { createI18n, LANGUAGES, matchLanguage, type Language } from '.';

describe('i18n', () => {
  it('escolhe o primeiro idioma conhecido, ou inglês', () => {
    expect(matchLanguage(['fr-FR', 'es-MX', 'pt-BR'])).toBe('es');
    expect(matchLanguage(['pt-PT'])).toBe('pt');
    expect(matchLanguage(['ko-KR', 'constructor'])).toBe('en');
  });

  it('formata números, horas e datas no idioma', () => {
    const sample = (language: Language) => {
      const { t, formatNumber, formatDay } = createI18n(language);
      return [formatNumber(12345), t.hour(0), t.hour(22), formatDay(new Date(2025, 9, 5))];
    };
    expect(sample('pt')).toEqual(['12.345', '0h', '22h', '5 de outubro']);
    expect(sample('en')).toEqual(['12,345', '12 AM', '10 PM', 'October 5']);
    expect(sample('es')).toEqual(['12.345', '0 h', '22 h', '5 de octubre']);
  });

  it('tem listas completas em todos os idiomas', () => {
    for (const language of Object.keys(LANGUAGES) as Language[]) {
      const { t } = createI18n(language);
      const lists = [t.months, t.monthsShort, t.weekdays, t.periods, t.slides.hours.titles, t.start.steps, t.start.how];
      expect(lists.map((list) => list.length)).toEqual([12, 12, 7, 4, 4, 3, 6]);
    }
  });
});
