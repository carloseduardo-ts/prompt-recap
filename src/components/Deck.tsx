import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { prefersReducedMotion } from '../lib/motion';
import { renderShareImage, shareImageName, type ShareFormat } from '../lib/shareImage';
import type { Report } from '../lib/types';
import { ShareModal, type ShareImage } from './ShareModal';
import { ShareSlide } from './ShareSlide';
import { Slide } from './Slide';
import { buildSlides, THEMES } from './slides';

const SLIDE_MS = 6500;
const SCROLL_SETTLE_MS = 90;

interface Props {
  report: Report;
  name: string;
  demo: boolean;
  onClose: () => void;
}

export function Deck({ report, name, demo, onClose }: Props) {
  const slides = useMemo(() => buildSlides(report, name, demo), [report, name, demo]);
  const last = slides.length; // o slide de compartilhar vem depois dos demais
  const deck = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(-1);
  const [playback, setPlayback] = useState<'playing' | 'paused' | 'off'>(() =>
    prefersReducedMotion() ? 'off' : 'playing',
  );
  const [playCount, setPlayCount] = useState(0); // reinicia a barra de progresso ao retomar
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
    const timer = setTimeout(() => goTo(current + 1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [playback, playCount, current, last, goTo]);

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

  async function openImage(format: ShareFormat) {
    const blob = await renderShareImage(report, name, format, demo);
    setImage({ url: URL.createObjectURL(blob), filename: shareImageName(report, format), format });
  }

  const playing = playback === 'playing';

  return (
    <section
      className={`wrap ${playback}`}
      aria-label="Retrospectiva"
      style={{ '--dur': `${SLIDE_MS}ms` } as CSSProperties}
    >
      <div className="bars" aria-hidden="true">
        {Array.from({ length: last + 1 }, (_, i) => (
          <i
            key={i === current ? `atual-${i}-${playCount}` : i}
            className={i < current ? 'done' : i === current ? 'cur' : ''}
          />
        ))}
      </div>
      <button className="close" type="button" onClick={onClose}>Sair</button>
      <div className="deck" ref={deck}>
        {slides.map((s, i) => (
          <Slide key={s.id} theme={s.theme} active={i === current}>{s.content}</Slide>
        ))}
        <Slide theme={THEMES.ink} active={current === last}>
          <ShareSlide report={report} name={name} demo={demo} onImage={openImage} onRestart={onClose} />
        </Slide>
      </div>
      <div className="nav">
        <button type="button" aria-label="Anterior" onClick={() => goTo(current - 1)}>‹</button>
        <button type="button" aria-label={playing ? 'Pausar' : 'Reproduzir'} onClick={togglePlay}>
          {playing ? '❚❚' : '▶'}
        </button>
        <button type="button" aria-label="Próxima" onClick={() => goTo(current + 1)}>›</button>
      </div>
      {image && <ShareModal image={image} onClose={() => setImage(null)} />}
    </section>
  );
}
