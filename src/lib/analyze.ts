import type { Conversation, ConversationRef, Message, Report } from './types';
import { DEFAULT_PROFILE, PROFILES, STOP_WORDS } from './vocabulary';

const MIN_WORD_LENGTH = 4;
const TITLE_WEIGHT = 3;
const TOP_WORDS = 8;
const CHARS_PER_TOKEN = 4;

function textOf(m: Message): string {
  if (typeof m.text === 'string' && m.text) return m.text;
  if (!Array.isArray(m.content)) return '';
  return m.content.filter((c) => c?.type === 'text').map((c) => c?.text ?? '').join(' ');
}

const tokenize = (s: string): string[] => s.toLowerCase().match(/[a-zà-ú]+/g) ?? [];
const isRelevant = (w: string) => w.length >= MIN_WORD_LENGTH && !STOP_WORDS.has(w);
const messagesOf = (c: Conversation) => (Array.isArray(c.chat_messages) ? c.chat_messages : []);
const indexOfMax = (xs: number[]) => xs.indexOf(Math.max(...xs));

function increment<K>(map: Map<K, number>, key: K, by = 1) {
  map.set(key, (map.get(key) ?? 0) + by);
}

const byCountDesc = (a: [string, number], b: [string, number]) => b[1] - a[1];

/** Maior sequência de dias consecutivos. Os dias são números inteiros (dias desde 1970). */
function longestStreak(days: Set<number>): number {
  let best = 0;
  let run = 0;
  let previous: number | null = null;
  for (const day of [...days].sort((a, b) => a - b)) {
    run = previous !== null && day - previous === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }
  return best;
}

/** Anos com mensagens, do mais recente ao mais antigo. */
export function availableYears(conversations: Conversation[]): number[] {
  const years = new Set<number>();
  for (const c of conversations) {
    for (const m of messagesOf(c)) {
      const year = new Date(m.created_at ?? c.created_at ?? 0).getFullYear();
      if (year > 2000) years.add(year);
    }
  }
  return [...years].sort((a, b) => b - a);
}

export function analyze(conversations: Conversation[], year: number): Report {
  const months: number[] = Array(12).fill(0);
  const weekdays: number[] = Array(7).fill(0);
  const hours: number[] = Array(24).fill(0);
  const profileScores: number[] = PROFILES.map(() => 0);
  const days = new Set<number>();
  const wordFrequency = new Map<string, number>();
  const openings = new Map<string, number>();
  let conversationCount = 0;
  let messageCount = 0;
  let wordCount = 0;
  let humanChars = 0;
  let claudeChars = 0;
  let longest: Report['longest'] = null;
  let first: ConversationRef | null = null;
  let last: ConversationRef | null = null;

  for (const c of conversations) {
    const messages = messagesOf(c);
    let inYear = 0;

    for (const m of messages) {
      const d = new Date(m.created_at ?? c.created_at ?? 0);
      if (d.getFullYear() !== year) continue;
      inYear++;
      months[d.getMonth()]++;
      weekdays[d.getDay()]++;
      hours[d.getHours()]++;
      days.add(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

      const text = textOf(m);
      if (m.sender === 'human') humanChars += text.length;
      else claudeChars += text.length;
      const words = tokenize(text);
      wordCount += words.length;
      if (m.sender !== 'human') continue;
      for (const w of words) {
        if (!isRelevant(w)) continue;
        increment(wordFrequency, w);
        PROFILES.forEach((p, i) => {
          if (p.keywords.has(w)) profileScores[i]++;
        });
      }
      if (words.length >= 2) increment(openings, `${words[0]} ${words[1]}`);
    }

    if (!inYear) continue;
    conversationCount++;
    messageCount += inYear;
    const title = c.name?.trim() || 'Conversa sem título';
    const date = new Date(c.created_at ?? messages[0]?.created_at ?? 0);
    for (const w of tokenize(title)) if (isRelevant(w)) increment(wordFrequency, w, TITLE_WEIGHT);
    if (!longest || inYear > longest.messages) longest = { title, date, messages: inYear };
    if (!first || date < first.date) first = { title, date };
    if (!last || date > last.date) last = { title, date };
  }

  const topOpening = [...openings].sort(byCountDesc)[0];
  const bestProfile = indexOfMax(profileScores);

  return {
    year,
    conversations: conversationCount,
    messages: messageCount,
    words: wordCount,
    tokens: { human: Math.round(humanChars / CHARS_PER_TOKEN), claude: Math.round(claudeChars / CHARS_PER_TOKEN) },
    months,
    hours,
    activeDays: days.size,
    bestStreak: longestStreak(days),
    peakMonth: indexOfMax(months),
    peakHour: indexOfMax(hours),
    peakWeekday: indexOfMax(weekdays),
    longest,
    first,
    last,
    topWords: [...wordFrequency].sort(byCountDesc).slice(0, TOP_WORDS).map(([w]) => w),
    topOpening: topOpening ? { text: topOpening[0], count: topOpening[1] } : null,
    profile: profileScores[bestProfile] > 0 ? PROFILES[bestProfile] : DEFAULT_PROFILE,
  };
}
