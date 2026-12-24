import { attitudeOf, readMood } from './mood';
import { classifyTask } from './tasks';
import type { Conversation, ConversationRef, Message, Report, TaskId } from './types';
import { PROFILES, STOP_WORDS } from './vocabulary';

const MIN_WORD_LENGTH = 4;
const TITLE_WEIGHT = 3;
const TOP_WORDS = 8;
const CHARS_PER_TOKEN = 4;
const TOP_TASKS = 5;
const TOP_PHRASES = 3;

function textOf(m: Message): string {
  if (typeof m.text === 'string' && m.text) return m.text;
  if (!Array.isArray(m.content)) return '';
  return m.content.filter((c) => c?.type === 'text').map((c) => c?.text ?? '').join(' ');
}

const tokenize = (s: string): string[] => s.toLowerCase().match(/\p{L}+/gu) ?? [];
const isRelevant = (w: string) => w.length >= MIN_WORD_LENGTH && !STOP_WORDS.has(w);
const messagesOf = (c: Conversation) => (Array.isArray(c.chat_messages) ? c.chat_messages : []);
const indexOfMax = (xs: number[]) => xs.indexOf(Math.max(...xs));

function increment<K>(map: Map<K, number>, key: K, by = 1) {
  map.set(key, (map.get(key) ?? 0) + by);
}

const byCountDesc = (a: [unknown, number], b: [unknown, number]) => b[1] - a[1];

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
  const tasks = new Map<TaskId, number>();
  const irritationPhrases = new Map<string, number>();
  const irritationDays = new Map<number, number>();
  let irritated = 0;
  let kindness = 0;
  let humanMessages = 0;
  let conversationCount = 0;
  let messageCount = 0;
  let wordCount = 0;
  let humanChars = 0;
  let assistantChars = 0;
  let longest: Report['longest'] = null;
  let first: ConversationRef | null = null;
  let last: ConversationRef | null = null;

  for (const c of conversations) {
    const messages = messagesOf(c);
    const requests: string[] = [];
    let inYear = 0;

    for (const m of messages) {
      const d = new Date(m.created_at ?? c.created_at ?? 0);
      if (d.getFullYear() !== year) continue;
      inYear++;
      months[d.getMonth()]++;
      weekdays[d.getDay()]++;
      hours[d.getHours()]++;
      const day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      days.add(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

      const text = textOf(m);
      if (m.sender === 'human') humanChars += text.length;
      else assistantChars += text.length;
      const words = tokenize(text);
      wordCount += words.length;
      if (m.sender !== 'human') continue;
      humanMessages++;
      requests.push(text);
      const mood = readMood(text);
      if (mood.kind) kindness++;
      if (mood.irritation.length) {
        irritated++;
        increment(irritationDays, +day);
        for (const phrase of mood.irritation) increment(irritationPhrases, phrase);
      }
      for (const w of words) {
        if (isRelevant(w)) increment(wordFrequency, w);
        PROFILES.forEach((p, i) => {
          if (p.keywords.has(w)) profileScores[i]++;
        });
      }
      if (words.length >= 2) increment(openings, `${words[0]} ${words[1]}`);
    }

    if (!inYear) continue;
    conversationCount++;
    messageCount += inYear;
    const title = c.name?.trim() || null;
    const task = classifyTask(title ?? '', requests);
    if (task) increment(tasks, task);
    const date = new Date(c.created_at ?? messages[0]?.created_at ?? 0);
    for (const w of tokenize(title ?? '')) if (isRelevant(w)) increment(wordFrequency, w, TITLE_WEIGHT);
    if (!longest || inYear > longest.messages) longest = { title, date, messages: inYear };
    if (!first || date < first.date) first = { title, date };
    if (!last || date > last.date) last = { title, date };
  }

  const topOpening = [...openings].sort(byCountDesc)[0];
  const bestProfile = indexOfMax(profileScores);
  const classified = [...tasks.values()].reduce((a, b) => a + b, 0);
  const worstDay = [...irritationDays].sort(byCountDesc)[0];

  return {
    year,
    conversations: conversationCount,
    messages: messageCount,
    words: wordCount,
    tokens: { human: Math.round(humanChars / CHARS_PER_TOKEN), assistant: Math.round(assistantChars / CHARS_PER_TOKEN) },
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
    profile: profileScores[bestProfile] > 0 ? PROFILES[bestProfile].id : 'curiosity',
    tasks: [...tasks].sort(byCountDesc).slice(0, TOP_TASKS).map(([id, count]) => ({ id, share: count / classified })),
    irritation: {
      count: irritated,
      share: irritated / Math.max(1, humanMessages),
      phrases: [...irritationPhrases].sort(byCountDesc).slice(0, TOP_PHRASES).map(([text, count]) => ({ text, count })),
      worstDay: worstDay ? new Date(worstDay[0]) : null,
    },
    kindness,
    ...attitudeOf(kindness, irritated),
  };
}
