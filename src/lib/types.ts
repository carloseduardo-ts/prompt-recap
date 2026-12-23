/** Formato (parcial) do conversations.json exportado pelo Claude. */
export interface Message {
  sender?: string;
  created_at?: string;
  text?: string;
  content?: ({ type?: string; text?: string } | null)[];
}

export interface Conversation {
  name?: string;
  created_at?: string;
  chat_messages?: Message[];
}

export type ProfileId = 'study' | 'business' | 'creation' | 'movement' | 'curiosity';

export interface ConversationRef {
  /** null quando a conversa não tem título. */
  title: string | null;
  date: Date;
}

export interface Report {
  year: number;
  conversations: number;
  messages: number;
  words: number;
  /** Estimativa, só com o texto visível das conversas. */
  tokens: { human: number; claude: number };
  /** Mensagens por mês (0 = janeiro). */
  months: number[];
  /** Mensagens por hora do dia (0–23). */
  hours: number[];
  activeDays: number;
  bestStreak: number;
  peakMonth: number;
  peakHour: number;
  peakWeekday: number;
  longest: (ConversationRef & { messages: number }) | null;
  first: ConversationRef | null;
  last: ConversationRef | null;
  topWords: string[];
  topOpening: { text: string; count: number } | null;
  profile: ProfileId;
}
