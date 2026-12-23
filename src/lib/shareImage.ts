import type { I18n } from '../i18n';
import { APP_NAME } from './app';
import type { Report } from './types';

export type ShareFormat = 'story' | 'post';

const HEADING = '"Archivo Black", Impact, sans-serif';
const BODY = 'Inter, system-ui, sans-serif';
const INK = '#1a1410';
const CREAM = '#fff7ef';
const YELLOW = '#ffd23f';
const CREAM_SOFT = 'rgba(255,247,239,.8)';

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

export const shareImageName = (r: Report, format: ShareFormat) => `prompt-recap-${r.year}-${format}.png`;

/** Desenha a imagem 9:16 (story) ou 1:1 (post) para o Instagram. */
export async function renderShareImage(
  r: Report,
  name: string,
  format: ShareFormat,
  demo: boolean,
  { t, formatNumber }: I18n,
): Promise<Blob> {
  const profile = t.profiles[r.profile].name;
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

  c.fillStyle = '#ff5a36';
  c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(26,20,16,.12)';
  fillCircle(c, W - 60, square ? 90 : 180, square ? 230 : 330);
  c.fillStyle = 'rgba(255,210,63,.55)';
  fillCircle(c, 80, H - (square ? 120 : 300), square ? 110 : 170);

  // cabeçalho e perfil
  c.fillStyle = INK;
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
  let headingSize = square ? 118 : 150;
  c.font = `${headingSize}px ${HEADING}`;
  const widestWord = Math.max(...profile.split(/\s+/).map((w) => c.measureText(w).width));
  headingSize = Math.floor(headingSize * Math.min(1, (W - 2 * P) / widestWord));
  c.font = `${headingSize}px ${HEADING}`;
  for (const line of wrapLines(c, profile, W - 2 * P)) {
    y += headingSize * 1.02;
    c.fillText(line, P, y);
  }
  y += square ? 40 : 70;

  // cartão com os números
  const cardHeight = square ? H - y - P - 10 : H - y - P - 110;
  const cardBottom = y + cardHeight;
  c.fillStyle = INK;
  fillRound(c, P, y, W - 2 * P, cardHeight, 48);

  const stats = [
    [formatNumber(r.conversations), t.share.conversations],
    [t.monthsShort[r.peakMonth], t.share.peakMonth],
    [String(r.bestStreak), t.share.streak],
    [t.hour(r.peakHour), t.share.favoriteHour],
  ];
  const left = P + 50;
  const columnWidth = (W - 2 * P - 120) / 2;
  const top = y + (square ? 50 : 70);
  stats.forEach(([value, label], i) => {
    const x = left + (i % 2) * (columnWidth + 20);
    const rowY = top + Math.floor(i / 2) * (square ? 170 : 200);
    c.fillStyle = YELLOW;
    c.fillRect(x, rowY, columnWidth - 20, 5);
    c.fillStyle = CREAM;
    let size = square ? 80 : 96;
    c.font = `${size}px ${HEADING}`;
    while (c.measureText(value).width > columnWidth - 20 && size > 40) {
      size -= 6;
      c.font = `${size}px ${HEADING}`;
    }
    c.fillText(value, x, rowY + (square ? 95 : 115));
    c.font = `600 ${square ? 28 : 34}px ${BODY}`;
    c.fillStyle = CREAM_SOFT;
    c.fillText(label, x, rowY + (square ? 135 : 160));
  });

  if (!square) {
    const captionY = top + 430;
    c.fillStyle = CREAM_SOFT;
    c.font = `800 32px ${BODY}`;
    c.fillText(t.image.messagesPerMonth, left, captionY + 20);

    const chartHeight = 180;
    const chartBottom = captionY + 50 + chartHeight;
    const barWidth = (W - 2 * P - 100) / 12;
    const max = Math.max(1, ...r.months);
    c.textAlign = 'center';
    r.months.forEach((v, i) => {
      const h = Math.max(6, (v / max) * chartHeight);
      const x = left + i * barWidth;
      c.fillStyle = i === r.peakMonth ? YELLOW : 'rgba(255,210,63,.35)';
      fillRound(c, x + 4, chartBottom - h, barWidth - 8, h, 8);
      c.fillStyle = 'rgba(255,247,239,.7)';
      c.font = `600 22px ${BODY}`;
      c.fillText(t.monthsShort[i], x + barWidth / 2, chartBottom + 34);
    });
    c.textAlign = 'left';

    if (r.topWords.length) {
      const topicsY = chartBottom + 80;
      c.fillStyle = CREAM_SOFT;
      c.font = `800 32px ${BODY}`;
      c.fillText(t.slides.topics.kicker, left, topicsY);
      c.font = `800 34px ${BODY}`;
      let x = left;
      let pillY = topicsY + 30;
      for (const [i, topic] of r.topWords.slice(0, 5).entries()) {
        const word = truncate(c, topic, W - 2 * left - 56);
        const width = c.measureText(word).width + 56;
        if (x + width > W - left) {
          x = left;
          pillY += 80;
        }
        if (pillY + 64 > cardBottom - 30) break;
        c.fillStyle = i ? 'rgba(255,247,239,.14)' : '#ff8fb1';
        fillRound(c, x, pillY, width, 64, 32);
        c.fillStyle = i ? CREAM : INK;
        c.fillText(word, x + 28, pillY + 44);
        x += width + 14;
      }
    }

    c.fillStyle = INK;
    c.font = `800 34px ${BODY}`;
    c.fillText(t.image.callToAction(APP_NAME), P, H - P - 40);
  }

  if (demo) {
    c.fillStyle = 'rgba(26,20,16,.7)';
    c.font = `600 24px ${BODY}`;
    c.textAlign = 'right';
    c.fillText(t.sample.toLowerCase(), W - P, square ? 60 : 90);
  }

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Falha ao gerar a imagem.'))), 'image/png'),
  );
}
