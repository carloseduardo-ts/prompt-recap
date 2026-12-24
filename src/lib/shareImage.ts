import type { I18n } from '../i18n';
import { APP_NAME } from './app';
import type { Report } from './types';

export type ShareFormat = 'story' | 'post';

const HEADING = '"Archivo Black", Impact, sans-serif';
const BODY = 'Inter, system-ui, sans-serif';

/** Cor da paleta em uso, em #rrggbb. O canvas não entende var(). */
const cssColor = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
const fade = (hex: string, alpha: number) => hex + Math.round(alpha * 255).toString(16).padStart(2, '0');

type Ctx = CanvasRenderingContext2D;

function fillRound(c: Ctx, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

function fillCircle(c: Ctx, x: number, y: number, r: number) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

function wrapLines(c: Ctx, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && c.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else line = candidate;
  }
  if (line) lines.push(line);
  return lines;
}

function truncate(c: Ctx, text: string, maxWidth: number): string {
  if (c.measureText(text).width <= maxWidth) return text;
  let s = text;
  while (s.length > 1 && c.measureText(`${s}…`).width > maxWidth) s = s.slice(0, -1);
  return `${s}…`;
}

/** Escolhe a fonte, diminuindo o tamanho até o texto caber na largura. */
function fitFont(c: Ctx, text: string, maxWidth: number, size: number, family: string, weight = 400) {
  c.font = `${weight} ${size}px ${family}`;
  const width = c.measureText(text).width;
  if (width > maxWidth) c.font = `${weight} ${Math.floor((size * maxWidth) / width)}px ${family}`;
}

export const shareImageName = (r: Report, format: ShareFormat) => `prompt-recap-${r.year}-${format}.png`;

/** Desenha a imagem 9:16 (story) ou 1:1 (post) para o Instagram. */
export async function renderShareImage(
  r: Report,
  name: string,
  format: ShareFormat,
  demo: boolean,
  { t, formatNumber, formatPercent }: I18n,
): Promise<Blob> {
  const profile = t.profiles[r.profile].name;
  const [ink, cream, brand, highlight] = ['ink', 'cream', 'brand', 'highlight'].map(cssColor);
  const accent = cssColor('accent-on-light');
  const creamSoft = fade(cream, 0.8);
  await Promise.allSettled(
    ['120px "Archivo Black"', '800 40px Inter', '600 40px Inter'].map((f) => document.fonts.load(f)),
  );

  const square = format === 'post';
  const W = 1080;
  const H = square ? 1080 : 1920;
  const P = square ? 80 : 90;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext('2d')!;

  c.fillStyle = brand;
  c.fillRect(0, 0, W, H);
  c.fillStyle = fade(ink, 0.12);
  fillCircle(c, W - 60, square ? 90 : 180, square ? 230 : 330);
  c.fillStyle = fade(highlight, 0.55);
  fillCircle(c, 80, H - (square ? 120 : 300), square ? 110 : 170);

  // cabeçalho e perfil
  c.fillStyle = ink;
  let y = square ? 130 : 220;
  c.font = `800 ${square ? 34 : 42}px ${BODY}`;
  c.fillText(`${APP_NAME} ${r.year}`, P, y);
  if (name) {
    y += square ? 50 : 62;
    c.font = `600 ${square ? 32 : 40}px ${BODY}`;
    c.fillText(truncate(c, name, W - 2 * P), P, y);
  }
  y += square ? 80 : 120;
  c.font = `800 ${square ? 30 : 36}px ${BODY}`;
  c.fillText(t.image.profile, P, y);
  let headingSize = square ? 98 : 140;
  c.font = `${headingSize}px ${HEADING}`;
  // no post, o perfil fica em uma linha; no story, pode quebrar entre palavras
  const unbreakable = square ? [profile] : profile.split(/\s+/);
  const widest = Math.max(...unbreakable.map((part) => c.measureText(part).width));
  headingSize = Math.floor(headingSize * Math.min(1, (W - 2 * P) / widest));
  c.font = `${headingSize}px ${HEADING}`;
  for (const line of square ? [profile] : wrapLines(c, profile, W - 2 * P)) {
    y += headingSize * 1.02;
    c.fillText(line, P, y);
  }
  y += square ? 40 : 60;

  // Dois cartões dividem o espaço que sobra: números e assuntos em cima, atitude embaixo.
  const width = W - 2 * P;
  const inset = 50;
  const left = P + inset;
  const right = W - left;
  const gap = square ? 20 : 24;
  const attitudeHeight = square ? 136 : 220;
  const bottom = square ? H - P : H - P - 95;
  const cardHeight = bottom - y - gap - attitudeHeight;

  const ranking = r.tasks.length
    ? r.tasks.map(({ id, share }) => ({ label: t.tasks[id], share }))
    : r.topWords.map((label) => ({ label, share: null }));
  const rows = ranking.slice(0, square ? 1 : 3);
  const statHeight = square ? 138 : 180;
  const rowHeight = 68;
  const paddingTop = square ? 38 : 50;
  const rankingTitle = rows.length ? 50 : 0;
  // a sobra (nome curto, perfil numa linha só) vira respiro entre as linhas
  const used = paddingTop + 2 * statHeight + rankingTitle + rows.length * rowHeight + (square ? 0 : 20);
  const air = Math.max(0, (cardHeight - used) / (2 + rows.length));

  c.fillStyle = ink;
  fillRound(c, P, y, width, cardHeight, 48);

  const stats = [
    [formatNumber(r.conversations), t.share.conversations],
    [formatNumber(r.irritation.count), t.share.irritation],
    [formatNumber(r.bestStreak), t.share.streak],
    [t.hour(r.peakHour), t.share.favoriteHour],
  ];
  const columnWidth = (width - 2 * inset - 30) / 2;
  stats.forEach(([value, label], i) => {
    const x = left + (i % 2) * (columnWidth + 30);
    const rowY = y + paddingTop + Math.floor(i / 2) * (statHeight + air);
    c.fillStyle = highlight;
    c.fillRect(x, rowY, columnWidth, 5);
    c.fillStyle = cream;
    fitFont(c, value, columnWidth, square ? 72 : 92, HEADING);
    c.fillText(value, x, rowY + (square ? 78 : 106));
    c.font = `600 ${square ? 26 : 32}px ${BODY}`;
    c.fillStyle = creamSoft;
    c.fillText(label, x, rowY + (square ? 112 : 150));
  });

  if (rows.length) {
    const rankingY = y + paddingTop + 2 * (statHeight + air) + 30;
    c.fillStyle = creamSoft;
    c.font = `800 32px ${BODY}`;
    c.fillText(r.tasks.length ? t.image.tasks : t.slides.topics.kicker, left, rankingY);
    rows.forEach(({ label, share }, i) => {
      const rowY = rankingY + 58 + i * (rowHeight + air);
      c.fillStyle = highlight;
      c.font = `36px ${HEADING}`;
      c.fillText(String(i + 1), left, rowY);
      if (share !== null) {
        c.fillStyle = cream;
        c.textAlign = 'right';
        c.fillText(formatPercent(Math.max(0.01, share)), right, rowY);
        c.textAlign = 'left';
      }
      // a barra só diz algo quando há com o que comparar
      if (share !== null && rows.length > 1) {
        c.fillStyle = fade(cream, 0.2);
        fillRound(c, left, rowY + 14, right - left, 6, 3);
        c.fillStyle = highlight;
        fillRound(c, left, rowY + 14, ((right - left) * share) / (rows[0].share ?? share), 6, 3);
      }
      c.fillStyle = cream;
      c.font = `600 36px ${BODY}`;
      c.fillText(truncate(c, label, right - left - 190), left + 52, rowY);
    });
  }

  const attitudeY = y + cardHeight + gap;
  const survivalWidth = square ? 270 : 300;
  const attitudeWidth = right - left - survivalWidth - 30;
  const attitude = t.attitudes[r.attitude].name;
  const survival = formatPercent(r.survival / 100);
  c.fillStyle = cream;
  fillRound(c, P, attitudeY, width, attitudeHeight, 48);
  c.fillStyle = ink;
  c.font = `800 ${square ? 26 : 32}px ${BODY}`;
  c.fillText(t.image.attitude, left, attitudeY + (square ? 50 : 76));
  fitFont(c, attitude, attitudeWidth, square ? 54 : 70, HEADING);
  c.fillStyle = accent;
  c.fillText(attitude, left, attitudeY + (square ? 106 : 156));
  c.fillStyle = ink;
  c.textAlign = 'right';
  fitFont(c, survival, survivalWidth, square ? 60 : 84, HEADING);
  c.fillText(survival, right, attitudeY + (square ? 68 : 108));
  fitFont(c, t.image.survival, survivalWidth, square ? 22 : 26, BODY, 600);
  c.fillText(t.image.survival, right, attitudeY + (square ? 104 : 156));
  c.textAlign = 'left';

  if (!square) {
    c.font = `800 34px ${BODY}`;
    c.fillText(t.image.callToAction(APP_NAME), P, H - P - 40);
  }

  if (demo) {
    c.fillStyle = fade(ink, 0.7);
    c.font = `600 24px ${BODY}`;
    c.textAlign = 'right';
    c.fillText(t.sample.toLowerCase(), W - P, square ? 60 : 90);
  }

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Falha ao gerar a imagem.'))), 'image/png'),
  );
}
