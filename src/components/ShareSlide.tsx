import { useState } from 'react';
import { useI18n } from '../i18n';
import { APP_NAME } from '../lib/app';
import type { ShareFormat } from '../lib/shareImage';
import type { Report } from '../lib/types';
import { Confetti } from './effects';
import { SampleTag } from './slides';
import { Stats } from './Stats';

interface Props {
  report: Report;
  name: string;
  demo: boolean;
  onImage: (format: ShareFormat) => Promise<void>;
  onRestart: () => void;
}

export function ShareSlide({ report: r, name, demo, onImage, onRestart }: Props) {
  const { t, formatNumber } = useI18n();
  const profile = t.profiles[r.profile].name;
  const [message, setMessage] = useState('');

  async function copy() {
    const text = t.share.caption({
      app: APP_NAME,
      year: r.year,
      profile,
      conversations: formatNumber(r.conversations),
      month: t.months[r.peakMonth],
      streak: r.bestStreak,
      hour: t.hour(r.peakHour),
      topic: r.topWords[0],
    });
    try {
      await navigator.clipboard.writeText(text);
      setMessage(t.share.copied);
    } catch {
      setMessage(text); // sem permissão: mostra a legenda para copiar à mão
    }
  }

  const makeImage = (format: ShareFormat) =>
    onImage(format).catch(() => setMessage(t.share.imageFailed));

  return (
    <>
      <div className="share">
        <span className="k">{APP_NAME} {r.year}{name && ` · ${name}`}</span>
        <h2>{profile}</h2>
        <Stats
          items={[
            [r.conversations, t.share.conversations],
            [t.monthsShort[r.peakMonth], t.share.peakMonth],
            [r.bestStreak, t.share.streak],
            [t.hour(r.peakHour), t.share.favoriteHour],
          ]}
        />
        {r.topWords[0] && <span>{t.share.topTopic} <strong>{r.topWords[0]}</strong></span>}
      </div>
      <p className="k">{t.share.heading}</p>
      <div className="ig">
        <button type="button" onClick={() => makeImage('story')}>{t.share.story}</button>
        <button type="button" onClick={() => makeImage('post')}>{t.share.post}</button>
      </div>
      <div className="row">
        <button className="btn" type="button" onClick={copy}>{t.share.copy}</button>
        <button className="btn" type="button" onClick={onRestart}>{t.share.restart}</button>
      </div>
      <p role="status">{message}</p>
      {demo && <SampleTag />}
      <Confetti />
    </>
  );
}
