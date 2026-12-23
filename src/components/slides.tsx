import type { CSSProperties, ReactNode } from 'react';
import { useI18n, type I18n } from '../i18n';
import { APP_NAME } from '../lib/app';
import { capitalize } from '../lib/format';
import { ATTITUDES } from '../lib/mood';
import type { Report } from '../lib/types';
import { CountUp, TypeIn } from './effects';
import type { SlideTheme } from './Slide';
import { fitStyle, Stats } from './Stats';

export const THEMES = {
  orange: { bg: '#ff5a36', fg: '#1a1410' },
  ink: { bg: '#1a1410', fg: '#fff7ef' },
  yellow: { bg: '#ffd23f', fg: '#1a1410' },
  green: { bg: '#0f3d3e', fg: '#fff7ef' },
  blue: { bg: '#2f6bff', fg: '#fff7ef' },
  cream: { bg: '#fff7ef', fg: '#1a1410' },
  red: { bg: '#c81d3a', fg: '#fff7ef' },
  pink: { bg: '#ff8fb1', fg: '#1a1410' },
} satisfies Record<string, SlideTheme>;

export interface SlideDef {
  id: string;
  theme: SlideTheme;
  content: ReactNode;
}

const TOKENS_PER_BOOK = 120_000;
const PAGES_PER_BOOK = 300;
const HOURS_PER_PERIOD = 6;

function MonthChart({ months, peak }: { months: number[]; peak: number }) {
  const { t } = useI18n();
  const max = Math.max(1, ...months);
  return (
    <div className="cols">
      {months.map((v, i) => (
        <div key={i} className={i === peak ? 'top' : ''}>
          <span style={{ '--h': `${(v / max) * 100}%`, transitionDelay: `${i * 60}ms` } as CSSProperties} />
          {t.monthsShort[i]}
        </div>
      ))}
    </div>
  );
}

interface Bar {
  label: string;
  value: number;
  highlight: boolean;
  color?: string;
}

function BarChart({ bars }: { bars: Bar[] }) {
  const { formatNumber } = useI18n();
  const max = Math.max(1, ...bars.map((b) => b.value));
  return (
    <div className="hbars" style={fitStyle(...bars.map((b) => formatNumber(b.value)))}>
      {bars.map(({ label, value, highlight, color }, i) => (
        <div key={label} className={highlight ? 'top' : ''}>
          {label}
          <span
            style={{ '--w': `${(value / max) * 100}%`, transitionDelay: `${300 + i * 150}ms`, background: color } as CSSProperties}
          />
          <CountUp value={value} />
        </div>
      ))}
    </div>
  );
}

function PeriodChart({ hours }: { hours: number[] }) {
  const { t } = useI18n();
  const totals = t.periods.map((_, i) =>
    hours.slice(i * HOURS_PER_PERIOD, (i + 1) * HOURS_PER_PERIOD).reduce((a, b) => a + b, 0),
  );
  const top = totals.indexOf(Math.max(...totals));
  return <BarChart bars={t.periods.map((label, i) => ({ label, value: totals[i], highlight: i === top }))} />;
}

/** Compara os tokens com livros ou, quando não chegam a um, com páginas. */
function BookEquivalent({ tokens }: { tokens: number }) {
  const { t, formatNumber } = useI18n();
  const books = tokens / TOKENS_PER_BOOK;
  if (books < 1) return <p>{t.slides.tokens.pages(Math.max(1, Math.round(books * PAGES_PER_BOOK)))}</p>;
  const count = Math.round(books);
  return <p>{t.slides.tokens.books(count, formatNumber(count), PAGES_PER_BOOK)}</p>;
}

export const SampleTag = () => <p className="sample">{useI18n().t.sample}</p>;

/** Todos os slides, menos o último (compartilhar), que tem interação própria. */
export function buildSlides(r: Report, name: string, demo: boolean, { t, formatNumber, formatPercent, formatDay }: I18n): SlideDef[] {
  const text = t.slides;
  const profile = t.profiles[r.profile];
  const totalTokens = r.tokens.human + r.tokens.claude;
  /** Nunca 0% quando houve alguma. */
  const percent = (share: number) => formatPercent(Math.max(0.01, share));
  const slides: SlideDef[] = [
    {
      id: 'abertura',
      theme: THEMES.orange,
      content: (
        <>
          <p className="k">{APP_NAME} {r.year}</p>
          <h2 className="huge">{text.opening.title(name)}</h2>
          <p>{text.opening.text}</p>
          {demo && <SampleTag />}
        </>
      ),
    },
    {
      id: 'numeros',
      theme: THEMES.ink,
      content: (
        <>
          <p className="k">{text.numbers.kicker}</p>
          <h2>{text.numbers.title}</h2>
          <Stats
            animated
            items={[
              [r.conversations, text.numbers.conversations],
              [r.messages, text.numbers.messages],
              [r.words, text.numbers.words],
              [r.activeDays, text.numbers.days],
            ]}
          />
        </>
      ),
    },
    {
      id: 'mes',
      theme: THEMES.yellow,
      content: (
        <>
          <p className="k">{text.month.kicker}</p>
          <h2>{capitalize(text.month.title(t.months[r.peakMonth]))}</h2>
          <p>{text.month.text(<CountUp value={r.months[r.peakMonth]} />)}</p>
          <MonthChart months={r.months} peak={r.peakMonth} />
        </>
      ),
    },
    {
      id: 'horario',
      theme: THEMES.green,
      content: (
        <>
          <p className="k">{text.hours.kicker}</p>
          <h2>{text.hours.titles[Math.floor(r.peakHour / HOURS_PER_PERIOD)]}</h2>
          <p>{text.hours.text(t.hour(r.peakHour), t.weekdays[r.peakWeekday])}</p>
          <PeriodChart hours={r.hours} />
        </>
      ),
    },
    {
      id: 'sequencia',
      theme: THEMES.blue,
      content: (
        <>
          <p className="k">{text.streak.kicker}</p>
          <div className="big" style={fitStyle(formatNumber(r.bestStreak))}><CountUp value={r.bestStreak} /></div>
          <h2>{text.streak.title(r.bestStreak)}</h2>
          <p>{text.streak.text}</p>
        </>
      ),
    },
    {
      id: 'tokens',
      theme: THEMES.cream,
      content: (
        <>
          <p className="k">{text.tokens.kicker}</p>
          <div className="big medium accent" style={fitStyle(`≈ ${formatNumber(totalTokens)}`)}>
            ≈ <CountUp value={totalTokens} />
          </div>
          <h2>{text.tokens.title}</h2>
          <BarChart
            bars={[
              { label: text.tokens.you, value: r.tokens.human, highlight: true },
              { label: 'Claude', value: r.tokens.claude, highlight: true, color: 'var(--orange)' },
            ]}
          />
          <BookEquivalent tokens={totalTokens} />
          <p className="sample">{text.tokens.note}</p>
        </>
      ),
    },
    ...(r.tasks.length
      ? [
          {
            id: 'pedidos',
            theme: THEMES.green,
            content: (
              <>
                <p className="k">{text.tasks.kicker}</p>
                <h2>{text.tasks.title}</h2>
                <ol className="rank">
                  {r.tasks.map(({ id, share }, i) => (
                    <li
                      key={id}
                      style={{ '--w': `${(share / r.tasks[0].share) * 100}%`, '--d': `${300 + i * 150}ms` } as CSSProperties}
                    >
                      <b>{i + 1}</b>
                      <span>{t.tasks[id]}</span>
                      <strong>{percent(share)}</strong>
                    </li>
                  ))}
                </ol>
                <p className="sample">{text.tasks.note}</p>
              </>
            ),
          },
        ]
      : []),
    {
      id: 'temas',
      theme: THEMES.pink,
      content: (
        <>
          <p className="k">{text.topics.kicker}</p>
          <h2>{text.topics.title}</h2>
          <div className="tags">
            {(r.topWords.length ? r.topWords : [text.topics.empty]).map((w, i) => (
              <span key={w} style={{ '--d': `${400 + i * 120}ms` } as CSSProperties}><b>{w}</b></span>
            ))}
          </div>
        </>
      ),
    },
  ];

  if (r.longest) {
    slides.push({
      id: 'mais-longa',
      theme: THEMES.ink,
      content: (
        <>
          <p className="k">{text.longest.kicker}</p>
          <div className="big accent" style={fitStyle(formatNumber(r.longest.messages))}><CountUp value={r.longest.messages} /></div>
          <h2>{text.longest.title}</h2>
          <div className="card"><b>{r.longest.title ?? t.untitled}</b>{text.longest.started(formatDay(r.longest.date))}</div>
        </>
      ),
    });
  }

  if (r.first && r.last) {
    slides.push({
      id: 'comeco-fim',
      theme: THEMES.yellow,
      content: (
        <>
          <p className="k">{text.range.kicker}</p>
          <h2>{text.range.title}</h2>
          <div className="pair">
            <div className="card"><span className="k">{text.range.first} · {formatDay(r.first.date)}</span><b>{r.first.title ?? t.untitled}</b></div>
            <div className="card"><span className="k">{text.range.last} · {formatDay(r.last.date)}</span><b>{r.last.title ?? t.untitled}</b></div>
          </div>
        </>
      ),
    });
  }

  if (r.topOpening) {
    slides.push({
      id: 'jeito',
      theme: THEMES.green,
      content: (
        <>
          <p className="k">{text.opener.kicker}</p>
          <h2><TypeIn text={`“${r.topOpening.text}…”`} /></h2>
          <p>{text.opener.text(<CountUp value={r.topOpening.count} />)}</p>
        </>
      ),
    });
  }

  const { count, share, phrases, worstDay } = r.irritation;
  slides.push(
    {
      id: 'irritacao',
      theme: THEMES.red,
      content: (
        <>
          <p className="k">{text.irritation.kicker}</p>
          <div className="big" style={fitStyle(formatNumber(count))}><CountUp value={count} /></div>
          <h2>{text.irritation.title(count)}</h2>
          <p>{worstDay ? text.irritation.text(percent(share), formatDay(worstDay)) : text.irritation.none}</p>
          {phrases.length > 0 && (
            <div className="tags">
              {phrases.map((phrase, i) => (
                <span key={phrase.text} style={{ '--d': `${600 + i * 150}ms` } as CSSProperties}>
                  <b>“{phrase.text}” {formatNumber(phrase.count)}×</b>
                </span>
              ))}
            </div>
          )}
          <p className="sample">{text.irritation.note}</p>
        </>
      ),
    },
    {
      id: 'atitude',
      theme: THEMES.cream,
      content: (
        <>
          <p className="k">{text.attitude.kicker}</p>
          <h2 className="huge accent">{t.attitudes[r.attitude].name}</h2>
          <p>{t.attitudes[r.attitude].description}</p>
          <div className="scale">
            {ATTITUDES.map(({ id }) => (
              <span key={id} className={id === r.attitude ? 'on' : ''}>{t.attitudes[id].name}</span>
            ))}
          </div>
          <Stats
            animated
            items={[
              [r.kindness, text.attitude.kindness],
              [count, text.attitude.irritation],
              [formatPercent(r.survival / 100), text.attitude.survival],
            ]}
          />
        </>
      ),
    },
  );

  slides.push({
    id: 'perfil',
    theme: THEMES.orange,
    content: (
      <>
        <p className="k">{text.profile.kicker}</p>
        <h2 className="big huge">{profile.name}</h2>
        <p>{profile.description}</p>
      </>
    ),
  });

  return slides;
}
