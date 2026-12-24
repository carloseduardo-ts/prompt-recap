import { useEffect, useState, type CSSProperties } from 'react';
import { useI18n } from '../i18n';
import { prefersReducedMotion } from '../lib/motion';
import { useSlideActive } from './Slide';

const COUNT_MS = 1200;
const CONFETTI_MS = 5200;
const CONFETTI_COLORS = ['brand', 'highlight', 'pink', 'blue', 'cream', 'success'].map((name) => `var(--${name})`);

/** Conta de 0 até o valor quando o slide entra. */
export function CountUp({ value }: { value: number }) {
  const { formatNumber } = useI18n();
  const active = useSlideActive();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      setShown(value);
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const progress = Math.min(1, Math.max(0, now - start) / COUNT_MS);
      setShown(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return <span>{formatNumber(shown)}</span>;
}

/** Digita o texto letra por letra quando o slide entra. */
export function TypeIn({ text }: { text: string }) {
  const active = useSlideActive();
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      setLength(text.length);
      return;
    }
    setLength(0);
    let interval: number | undefined;
    const delay = window.setTimeout(() => {
      interval = window.setInterval(() => setLength((n) => Math.min(text.length, n + 1)), 70);
    }, 500);
    return () => {
      clearTimeout(delay);
      clearInterval(interval);
    };
  }, [active, text]);

  return (
    <span className="type" aria-label={text} role="text">
      {text.slice(0, length) || '\u00a0'}
    </span>
  );
}

const makePieces = () =>
  Array.from({ length: 60 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    '--t': `${2.4 + Math.random() * 2}s`,
    '--d': `${Math.random() * 0.8}s`,
    '--x': `${(Math.random() - 0.5) * 200}px`,
  })) as CSSProperties[];

export function Confetti() {
  const active = useSlideActive();
  const [pieces, setPieces] = useState<CSSProperties[]>([]);

  useEffect(() => {
    if (!active || prefersReducedMotion()) return;
    setPieces(makePieces());
    const timer = setTimeout(() => setPieces([]), CONFETTI_MS);
    return () => {
      clearTimeout(timer);
      setPieces([]);
    };
  }, [active]);

  if (!pieces.length) return null;
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  );
}
