import type { Conversation } from './types';

const TOPICS = ['Resumo de direito do trabalho', 'Revisão do TCC', 'Legenda para post da marca', 'Planilha de vendas do mês', 'Treino de corrida de 5 km', 'Ideias de logo', 'Prova de processo civil', 'Como calcular preço de venda'];
const OPENINGS = ['me ajuda a', 'como faço', 'pode revisar', 'explica o'];
const HOURS = [8, 10, 14, 20, 21, 22, 23];

/** Conversas fictícias, sempre as mesmas (gerador com semente fixa). */
export function demoConversations(year: number): Conversation[] {
  let seed = 7;
  const random = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

  return Array.from({ length: 140 }, (_, i) => {
    const month = Math.min(11, Math.floor(random() * random() * 14 + random() * 4));
    const day = 1 + Math.floor(random() * 27);
    const hour = HOURS[Math.floor(random() * HOURS.length)];
    const start = new Date(year, month, day, hour, Math.floor(random() * 60));
    const length = 2 + Math.floor(random() * random() * 60);
    const topic = TOPICS[i % TOPICS.length];
    return {
      name: topic,
      created_at: start.toISOString(),
      chat_messages: Array.from({ length }, (_, k) => ({
        sender: k % 2 ? 'assistant' : 'human',
        created_at: new Date(+start + k * 60_000).toISOString(),
        text: k % 2 ? 'Claro, vamos lá.' : `${OPENINGS[k % 4]} ${topic.toLowerCase()}`,
      })),
    };
  });
}
