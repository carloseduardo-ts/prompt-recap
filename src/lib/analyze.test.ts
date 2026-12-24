import { describe, expect, it } from 'vitest';
import { createI18n, LANGUAGES, type Language } from '../i18n';
import { analyze, availableYears } from './analyze';
import { demoConversations } from './demo';
import { DEFAULT_PROVIDER } from './providers';
import type { Conversation } from './types';

// Datas sem fuso são lidas no horário local, como a análise faz.
const conv = (name: string, dates: string[], text = ''): Conversation => ({
  name,
  created_at: dates[0],
  chat_messages: dates.map((created_at) => ({ sender: 'human', created_at, text })),
});

describe('analyze', () => {
  it('conta só as mensagens do ano pedido', () => {
    const list = [conv('Virada', ['2024-12-31T23:00:00', '2025-01-01T10:00:00']), conv('Antiga', ['2024-05-01T10:00:00'])];
    const r = analyze(list, 2025);
    expect([r.conversations, r.messages, r.peakMonth, r.peakHour]).toEqual([1, 1, 0, 10]);
    expect(availableYears(list)).toEqual([2025, 2024]);
  });

  it('calcula a maior sequência atravessando meses', () => {
    const days = ['2025-01-30', '2025-01-31', '2025-02-01', '2025-02-03'].map((d) => `${d}T12:00:00`);
    const r = analyze([conv('x', days)], 2025);
    expect([r.bestStreak, r.activeDays]).toEqual([3, 4]);
  });

  it('identifica perfil, temas e abertura, ignorando palavras comuns', () => {
    const r = analyze([conv('Treino', ['2025-03-01T08:00:00', '2025-03-01T08:01:00'], 'Quero correr maratona')], 2025);
    expect(r.profile).toBe('movement');
    expect(r.topWords).toEqual(['treino', 'correr', 'maratona']);
    expect(r.topOpening).toEqual({ text: 'quero correr', count: 2 });
  });

  it('lê o texto de content e tolera dados incompletos', () => {
    const r = analyze(
      [{}, { chat_messages: [{ sender: 'human', created_at: '2025-03-01T08:00:00', content: [null, { type: 'text', text: 'olá mundo' }, { type: 'tool_use' }] }] }],
      2025,
    );
    expect([r.words, r.longest?.title, r.profile]).toEqual([2, null, 'curiosity']);
  });

  it('mede broncas, elogios e assuntos, sem contar texto colado', () => {
    const day = (d: number, text: string) => conv('Bug no app', [`2025-03-0${d}T08:00:00`], text);
    const r = analyze(
      [
        day(1, 'NAO É ISSO, tá errado!'),
        day(2, 'de novo? eu disse azul'),
        day(2, 'That’s not it'),
        day(3, 'Perfeito, obrigado'),
        day(4, `resuma: ${'texto '.repeat(100)} de novo`),
        conv('Receita de bolo', ['2025-03-05T08:00:00'], 'como faço?'),
      ],
      2025,
    );
    expect([r.irritation.count, r.irritation.share, r.kindness, r.attitude]).toEqual([3, 0.5, 1, 'shortFuse']);
    expect(r.irritation.worstDay).toEqual(new Date(2025, 2, 2));
    expect(r.irritation.phrases[0]).toEqual({ text: 'não é isso', count: 1 });
    expect(r.tasks.map((t) => [t.id, Math.round(t.share * 100)])).toEqual([['code', 83], ['everyday', 17]]);
  });

  it('não inventa bronca nem assunto quando não há', () => {
    const r = analyze([conv('Olá', ['2025-03-01T08:00:00'], 'tudo bem?')], 2025);
    expect([r.irritation.count, r.irritation.worstDay, r.attitude, r.survival, r.tasks]).toEqual([0, null, 'neutral', 50, []]);
  });

  it('deixa pedidos e código fora dos temas', () => {
    const r = analyze([conv('', ['2025-03-01T08:00:00'], 'Faça null const return jardim')], 2025);
    expect(r.topWords).toEqual(['jardim']);
  });

  it('estima os tokens de cada lado, só com o texto do ano', () => {
    const message = (sender: string, created_at: string, length: number) => ({ sender, created_at, text: 'a'.repeat(length) });
    const chat_messages = [
      message('human', '2025-03-01T08:00:00', 40),
      message('assistant', '2025-03-01T08:01:00', 400),
      message('human', '2024-03-01T08:00:00', 4000),
    ];
    expect(analyze([{ chat_messages }], 2025).tokens).toEqual({ human: 10, assistant: 100 });
  });

  it('entende conversas em inglês e espanhol', () => {
    const english = analyze([conv('Marathon plan', ['2025-03-01T08:00:00'], 'I want a running workout with my friends')], 2025);
    expect(english.topWords).toEqual(['marathon', 'plan', 'running', 'workout', 'friends']);
    const spanish = analyze([conv('Mañana', ['2025-03-01T08:00:00'], 'Necesito un entrenamiento para el pingüino')], 2025);
    expect(spanish.topWords).toEqual(['mañana', 'entrenamiento', 'pingüino']);
    expect([english.profile, spanish.profile]).toEqual(['movement', 'movement']);
  });

  it.each(Object.keys(LANGUAGES) as Language[])('gera dados de exemplo dentro do ano, com perfil: %s', (language) => {
    const conversations = demoConversations(2025, createI18n(language, DEFAULT_PROVIDER).t.demo);
    expect(availableYears(conversations)).toEqual([2025]);
    expect(analyze(conversations, 2025).profile).not.toBe('curiosity');
  });
});
