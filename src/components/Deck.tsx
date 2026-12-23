import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useI18n } from '../i18n';
import { prefersReducedMotion } from '../lib/motion';
import { renderShareImage, shareImageName, type ShareFormat } from '../lib/shareImage';
import type { Report } from '../lib/types';
import { ShareModal, type ShareImage } from './ShareModal';
import { ShareSlide } from './ShareSlide';
import { Slide } from './Slide';
import { buildSlides, THEMES } from './slides';

const SLIDE_MS = 6500;
const SPEEDS = [1, 1.5, 2];
const SCROLL_SETTLE_MS = 90;

const ICONS = {
  previous: 'M14.5 5.5 8 12l6.5 6.5',
  next: 'M9.5 5.5 16 12l-6.5 6.5',
  pause: 'M8.5 6v12M15.5 6v12',
  play: 'M8.5 5.5v13l10-6.5z',
};

const Icon = ({ name }: { name: keyof typeof ICONS }) => (
  <svg className={name} viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[name]} /></svg>
);

interface Props {
  report: Report;
  name: string;
  demo: boolean;
  onClose: () => void;
}

export function Deck({ report, name, demo, onClose }: Props) {
  const i18n = useI18n();
  const t = i18n.t.deck;
  const slides = useMemo(() => buildSlides(report, name, demo, i18n), [report, name, demo, i18n]);
  const last = slides.length; // o slide de compartilhar vem depois dos demais
  const deck = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(-1);
  const [playback, setPlayback] = useState<'playing' | 'paused' | 'off'>(() =>
    prefersReducedMotion() ? 'off' : 'playing',
  );
  const [playCount, setPlayCount] = useState(0); // reinicia a barra de progresso ao retomar ou mudar a velocidade
  const [speed, setSpeed] = useState(SPEEDS[0]);
  const slideMs = SLIDE_MS / speed;
  const [image, setImage] = useState<ShareImage | null>(null);

  const goTo = useCallback(
    (index: number) => {
      const el = deck.current;
      if (!el) return;
      const target = Math.max(0, Math.min(last, index));
      el.scrollTo({ left: target * el.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    },
    [last],
  );

  // Ativa o primeiro slide só depois de o navegador calcular o estado inicial, senão a entrada não anima.
  useEffect(() => {
    void deck.current?.offsetWidth;
    setCurrent(0);
  }, []);

  // O scroll é a fonte da verdade: vale para toque, teclado, botões e avanço automático.
  useEffect(() => {
    const el = deck.current!;
    let timer: number | undefined;
    const onScroll = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        const index = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
        setCurrent(index);
        if (index >= last) setPlayback('off');
      }, SCROLL_SETTLE_MS);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      el.removeEventListener('scroll', onScroll);
    };
  }, [last]);

  useEffect(() => {
    if (playback !== 'playing' || current < 0 || current >= last) return;
    const timer = setTimeout(() => goTo(current + 1), slideMs);
    return () => clearTimeout(timer);
  }, [playback, playCount, slideMs, current, last, goTo]);

  useEffect(() => {
    if (image) return; // o <dialog> trata o próprio teclado
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goTo(current + 1);
      else if (e.key === 'ArrowLeft') goTo(current - 1);
      else if (e.key === 'Escape') onClose();
      else return;
      e.preventDefault();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [image, current, goTo, onClose]);

  useEffect(() => {
    if (image) return () => URL.revokeObjectURL(image.url);
  }, [image]);

  function togglePlay() {
    if (playback === 'playing') {
      setPlayback('paused');
      return;
    }
    setPlayback('playing');
    setPlayCount((n) => n + 1);
    if (current >= last) goTo(0);
  }

  function changeSpeed() {
    setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]);
    setPlayCount((n) => n + 1);
  }

  async function openImage(format: ShareFormat) {
    const blob = await renderShareImage(report, name, format, demo, i18n);
    const file = new File([blob], shareImageName(report, format), { type: blob.type });
    setImage({ url: URL.createObjectURL(file), file, format });
  }

  const playing = playback === 'playing';
  const speedLabel = `${i18n.formatNumber(speed)}×`;

  return (
    <section
      className={`wrap ${playback}${slides[current]?.theme === THEMES.cream ? ' light' : ''}`}
      aria-label={t.label}
      style={{ '--dur': `${slideMs}ms` } as CSSProperties}
    >
      <div className="bars" aria-hidden="true">
        {Array.from({ length: last + 1 }, (_, i) => (
          <i
            key={i === current ? `atual-${i}-${playCount}` : i}
            className={i < current ? 'done' : i === current ? 'cur' : ''}
          />
        ))}
      </div>
      <button className="corner speed" type="button" aria-label={t.speed(speedLabel)} title={t.changeSpeed} onClick={changeSpeed}>
        {speedLabel}
      </button>
      <button className="corner close" type="button" onClick={onClose}>{t.close}</button>
      <div className="deck" ref={deck}>
        {slides.map((s, i) => (
          <Slide key={s.id} theme={s.theme} active={i === current}>{s.content}</Slide>
        ))}
        <Slide theme={THEMES.ink} active={current === last}>
          <ShareSlide report={report} name={name} demo={demo} onImage={openImage} onRestart={onClose} />
        </Slide>
      </div>
      <div className="nav">
        <button type="button" aria-label={t.previous} onClick={() => goTo(current - 1)}><Icon name="previous" /></button>
        <button type="button" aria-label={playing ? t.pause : t.play} onClick={togglePlay}>
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <button type="button" aria-label={t.next} onClick={() => goTo(current + 1)}><Icon name="next" /></button>
      </div>
      {image && <ShareModal image={image} onClose={() => setImage(null)} />}
    </section>
  );
}
