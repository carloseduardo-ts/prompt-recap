import { useState } from 'react';
import { formatNumber, MONTHS, MONTHS_SHORT } from '../lib/format';
import type { ShareFormat } from '../lib/shareImage';
import type { Report } from '../lib/types';
import { Confetti } from './effects';
import { SampleTag } from './slides';

interface Props {
  report: Report;
  name: string;
  demo: boolean;
  onImage: (format: ShareFormat) => Promise<void>;
  onRestart: () => void;
}

function caption(r: Report): string {
  const topic = r.topWords[0] ? ` Tema número 1: ${r.topWords[0]}.` : '';
  return `Minha retrospectiva Claude ${r.year}: ${r.profile.name} ✨ ${r.conversations} conversas, pico em ${MONTHS[r.peakMonth]}, ${r.bestStreak} dias seguidos e horário favorito às ${r.peakHour}h.${topic}`;
}

export function ShareSlide({ report: r, name, demo, onImage, onRestart }: Props) {
  const [message, setMessage] = useState('');

  async function copy() {
    const text = caption(r);
    try {
      await navigator.clipboard.writeText(text);
      setMessage('Legenda copiada.');
    } catch {
      setMessage(text); // sem permissão: mostra a legenda para copiar à mão
    }
  }

  const makeImage = (format: ShareFormat) =>
    onImage(format).catch(() => setMessage('Não deu para gerar a imagem neste navegador.'));

  return (
    <>
      <div className="share">
        <span className="k">Retrospectiva Claude {r.year}{name && ` · ${name}`}</span>
        <h2>{r.profile.name}</h2>
        <div className="stats">
          <div><b>{formatNumber(r.conversations)}</b>conversas</div>
          <div><b>{MONTHS_SHORT[r.peakMonth]}</b>mês pico</div>
          <div><b>{r.bestStreak}</b>dias seguidos</div>
          <div><b>{r.peakHour}h</b>horário favorito</div>
        </div>
        {r.topWords[0] && <span>Tema número 1: <strong>{r.topWords[0]}</strong></span>}
      </div>
      <p className="k">Compartilhe no Instagram</p>
      <div className="ig">
        <button type="button" onClick={() => makeImage('story')}>Imagem para story</button>
        <button type="button" onClick={() => makeImage('post')}>Imagem para post</button>
      </div>
      <div className="row">
        <button className="btn" type="button" onClick={copy}>Copiar legenda</button>
        <button className="btn" type="button" onClick={onRestart}>Ver outro ano</button>
      </div>
      <p role="status">{message}</p>
      {demo && <SampleTag />}
      <Confetti />
    </>
  );
}
