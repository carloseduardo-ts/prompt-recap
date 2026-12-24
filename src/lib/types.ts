/** Formato (parcial) do conversations.json exportado pelo Claude. O do ChatGPT é convertido para ele em readExport.ts. */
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

export type TaskId =
  | 'code' | 'writing' | 'study' | 'design' | 'data' | 'business'
  | 'translation' | 'career' | 'health' | 'money' | 'everyday' | 'ideas';

export type AttitudeId = 'angel' | 'goodBoss' | 'mixed' | 'shortFuse' | 'villain' | 'neutral';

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
  tokens: { human: number; assistant: number };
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
  /** Assuntos mais comuns; share é a fração das conversas com assunto identificado. */
  tasks: { id: TaskId; share: number }[];
  /** Mensagens da pessoa com sinais de irritação. */
  irritation: { count: number; share: number; phrases: { text: string; count: number }[]; worstDay: Date | null };
  /** Mensagens com elogio ou agradecimento. */
  kindness: number;
  attitude: AttitudeId;
  /** "Chance de sobreviver à IA", em %. É só uma piada. */
  survival: number;
}
