import type { Conversation, Message } from './types';

/** Formato (parcial) de uma conversa exportada pelo ChatGPT: as mensagens ficam em uma árvore, e as datas, em segundos. */
interface ChatGptMessage {
  author?: { role?: string };
  create_time?: number | null;
  content?: { parts?: unknown[]; text?: unknown } | null;
  metadata?: { is_visually_hidden_from_conversation?: boolean } | null;
}

export interface ChatGptConversation {
  title?: string | null;
  create_time?: number | null;
  mapping: Record<string, { message?: ChatGptMessage | null } | null>;
}

const SENDERS: Record<string, string> = { user: 'human', assistant: 'assistant' };

export const isChatGpt = (c: object): c is ChatGptConversation =>
  'mapping' in c && c.mapping !== null && typeof c.mapping === 'object';

const stringOf = (value: unknown) => (typeof value === 'string' ? value : '');

/** Em parts, imagens e outros anexos vêm como objetos sem texto. */
function textOf(content: ChatGptMessage['content']): string {
  if (!Array.isArray(content?.parts)) return stringOf(content?.text);
  return content.parts
    .map((part) => stringOf(part) || stringOf((part as { text?: unknown } | null)?.text))
    .filter(Boolean)
    .join(' ');
}

/** Converte para o formato do Claude, o único que a análise conhece. */
export function fromChatGpt({ title, create_time, mapping }: ChatGptConversation): Conversation {
  const messages: { time: number; sender: string; text: string }[] = [];
  for (const node of Object.values(mapping)) {
    const message = node?.message;
    const sender = SENDERS[message?.author?.role ?? ''];
    if (!message || !sender || message.metadata?.is_visually_hidden_from_conversation) continue;
    const text = textOf(message.content);
    if (text.trim()) messages.push({ time: message.create_time ?? create_time ?? 0, sender, text });
  }
  messages.sort((a, b) => a.time - b.time);

  const toIso = (seconds: number) => new Date(seconds * 1000).toISOString();
  return {
    name: title ?? undefined,
    created_at: toIso(create_time ?? messages[0]?.time ?? 0),
    chat_messages: messages.map(({ time, sender, text }): Message => ({ sender, created_at: toIso(time), text })),
  };
}
