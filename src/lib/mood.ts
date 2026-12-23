import { fold } from './text';
import type { AttitudeId } from './types';

/** Acima disso, a mensagem costuma ter texto colado, que não diz nada sobre o humor de quem escreve. */
const MAX_LENGTH = 400;

// Os três idiomas valem juntos: português, inglês e espanhol.
const IRRITATION = [
  'de novo', 'não é isso', 'não era isso', 'não foi isso', 'tá errado', 'está errado', 'continua errado', 'ficou errado', 'não funciona', 'não funcionou', 'não deu certo', 'já falei', 'já disse', 'eu falei', 'eu disse', 'não entendeu', 'nada a ver', 'piorou', 'horrível', 'péssimo', 'presta atenção', 'que saco', 'aff', 'pqp',
  "that's wrong", "that's not", 'not what i asked', 'not what i wanted', 'still wrong', 'still not', 'not working', "doesn't work", "didn't work", 'try again', 'i said', 'i told you', 'already told you', 'you missed', 'terrible', 'useless', 'ugh', 'wtf',
  'otra vez', 'no es eso', 'no era eso', 'está mal', 'sigue mal', 'no funciona', 'no funcionó', 'ya te dije', 'te dije', 'no entendiste', 'nada que ver', 'empeoró', 'pésimo', 'qué horror',
];
const KINDNESS = [
  'obrigado', 'obrigada', 'valeu', 'perfeito', 'ótimo', 'excelente', 'muito bom', 'ficou bom', 'amei', 'adorei', 'gostei', 'maravilhoso', 'parabéns', 'arrasou',
  'thanks', 'thank you', 'perfect', 'great', 'awesome', 'excellent', 'amazing', 'love it', 'good job', 'well done', 'brilliant',
  'gracias', 'perfecto', 'genial', 'muy bien', 'muy bueno', 'me encanta', 'buen trabajo', 'increíble', 'maravilloso',
];

const compile = (phrases: string[]) =>
  phrases.map((text) => ({ text, pattern: new RegExp(`(?<![a-z0-9])${fold(text)}(?![a-z0-9])`) }));
const IRRITATION_PATTERNS = compile(IRRITATION);
const KINDNESS_PATTERNS = compile(KINDNESS);

/** Expressões de irritação na mensagem e se há nela um elogio ou agradecimento. */
export function readMood(message: string): { irritation: string[]; kind: boolean } {
  if (message.length > MAX_LENGTH) return { irritation: [], kind: false };
  const text = fold(message);
  return {
    irritation: IRRITATION_PATTERNS.filter((p) => p.pattern.test(text)).map((p) => p.text),
    kind: KINDNESS_PATTERNS.some((p) => p.pattern.test(text)),
  };
}

/** Do mais gentil ao mais bravo, com a proporção mínima de elogios de cada um. */
export const ATTITUDES: { id: Exclude<AttitudeId, 'neutral'>; minKindness: number }[] = [
  { id: 'angel', minKindness: 0.8 },
  { id: 'goodBoss', minKindness: 0.55 },
  { id: 'mixed', minKindness: 0.35 },
  { id: 'shortFuse', minKindness: 0.15 },
  { id: 'villain', minKindness: 0 },
];

export function attitudeOf(kind: number, irritated: number): { attitude: AttitudeId; survival: number } {
  const total = kind + irritated;
  const attitude = total ? ATTITUDES.find((a) => kind / total >= a.minKindness)!.id : 'neutral';
  // piada: de 5% a 95%, puxada para o meio quando há poucas mensagens
  return { attitude, survival: Math.round(5 + (90 * (kind + 1)) / (total + 2)) };
}
