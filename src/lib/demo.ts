import type { Conversation } from './types';

const HOURS = [8, 10, 14, 20, 21, 22, 23];

export interface DemoTexts {
  topics: string[];
  openings: string[];
  reply: string;
  irritated: string[];
  kind: string[];
}

/** Conversas fictícias, sempre as mesmas (gerador com semente fixa). */
export function demoConversations(year: number, { topics, openings, reply, irritated, kind }: DemoTexts): Conversation[] {
  let seed = 7;
  const random = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

  // de vez em quando, uma bronca ou um elogio no lugar do pedido
  const request = (i: number, k: number, topic: string) => {
    if ((i + k) % 22 === 0) return irritated[(i + k / 2) % irritated.length];
    if ((i + k) % 58 === 1) return kind[(i + k) % kind.length];
    return `${openings[k % openings.length]} ${topic.toLowerCase()}`;
  };

  return Array.from({ length: 140 }, (_, i) => {
    const month = Math.min(11, Math.floor(random() * random() * 14 + random() * 4));
    const day = 1 + Math.floor(random() * 27);
    const hour = HOURS[Math.floor(random() * HOURS.length)];
    const start = new Date(year, month, day, hour, Math.floor(random() * 60));
    const length = 2 + Math.floor(random() * random() * 60);
    const topic = topics[i % topics.length];
    return {
      name: topic,
      created_at: start.toISOString(),
      chat_messages: Array.from({ length }, (_, k) => ({
        sender: k % 2 ? 'assistant' : 'human',
        created_at: new Date(+start + k * 60_000).toISOString(),
        text: k % 2 ? reply : request(i, k, topic),
      })),
    };
  });
}
