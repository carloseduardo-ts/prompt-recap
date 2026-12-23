import type { CSSProperties, ReactNode } from 'react';
import { formatDay, MONTHS, MONTHS_SHORT, periodOfDay, WEEKDAYS } from '../lib/format';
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
  pink: { bg: '#ff8fb1', fg: '#1a1410' },
} satisfies Record<string, SlideTheme>;

export interface SlideDef {
  id: string;
  theme: SlideTheme;
  content: ReactNode;
}

const PERIODS = ['Madrugada', 'Manhã', 'Tarde', 'Noite'];

function MonthChart({ months, peak }: { months: number[]; peak: number }) {
  const max = Math.max(1, ...months);
  return (
    <div className="cols">
      {months.map((v, i) => (
        <div key={i} className={i === peak ? 'top' : ''}>
          <span style={{ '--h': `${(v / max) * 100}%`, transitionDelay: `${i * 60}ms` } as CSSProperties} />
          {MONTHS_SHORT[i]}
        </div>
      ))}
    </div>
  );
}

function PeriodChart({ hours }: { hours: number[] }) {
  const totals = PERIODS.map((_, i) => hours.slice(i * 6, i * 6 + 6).reduce((a, b) => a + b, 0));
  const max = Math.max(1, ...totals);
  const top = totals.indexOf(Math.max(...totals));
  return (
    <div className="hbars" style={fitStyle(...totals)}>
      {PERIODS.map((label, i) => (
        <div key={label} className={i === top ? 'top' : ''}>
          {label}
          <span style={{ '--w': `${(totals[i] / max) * 100}%`, transitionDelay: `${300 + i * 150}ms` } as CSSProperties} />
          <CountUp value={totals[i]} />
        </div>
      ))}
    </div>
  );
}

export const SampleTag = () => <p className="sample">Dados de exemplo</p>;

/** Todos os slides, menos o último (compartilhar), que tem interação própria. */
export function buildSlides(r: Report, name: string, demo: boolean): SlideDef[] {
  const slides: SlideDef[] = [
    {
      id: 'abertura',
      theme: THEMES.orange,
      content: (
        <>
          <p className="k">Retrospectiva {r.year}</p>
          <h2 className="huge">{name ? `${name}, este` : 'Este'} foi o seu ano com o Claude</h2>
          <p>As telas avançam sozinhas. Toque em ‹ › para ir no seu ritmo.</p>
          {demo && <SampleTag />}
        </>
      ),
    },
    {
      id: 'numeros',
      theme: THEMES.ink,
      content: (
        <>
          <p className="k">Em números</p>
          <h2>Foram muitas ideias trocadas</h2>
          <Stats
            animated
            items={[
              [r.conversations, 'conversas'],
              [r.messages, 'mensagens'],
              [r.words, 'palavras'],
              [r.activeDays, 'dias com conversa'],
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
          <p className="k">Seu mês mais ativo</p>
          <h2>{MONTHS[r.peakMonth]} foi o seu pico</h2>
          <p><CountUp value={r.months[r.peakMonth]} /> mensagens só nesse mês.</p>
          <MonthChart months={r.months} peak={r.peakMonth} />
        </>
      ),
    },
    {
      id: 'horario',
      theme: THEMES.green,
      content: (
        <>
          <p className="k">Quando você aparece</p>
          <h2>Você é {periodOfDay(r.peakHour)}</h2>
          <p>
            O horário campeão foi {r.peakHour}h, e {WEEKDAYS[r.peakWeekday]} foi o dia da semana com mais mensagens.
          </p>
          <PeriodChart hours={r.hours} />
        </>
      ),
    },
    {
      id: 'sequencia',
      theme: THEMES.blue,
      content: (
        <>
          <p className="k">Sequência recorde</p>
          <div className="big" style={fitStyle(r.bestStreak)}><CountUp value={r.bestStreak} /></div>
          <h2>{r.bestStreak === 1 ? 'dia' : 'dias seguidos'} conversando com o Claude</h2>
          <p>Sem pular um dia sequer.</p>
        </>
      ),
    },
    {
      id: 'temas',
      theme: THEMES.pink,
      content: (
        <>
          <p className="k">Temas do ano</p>
          <h2>As palavras que mais apareceram</h2>
          <div className="tags">
            {(r.topWords.length ? r.topWords : ['sem dados']).map((w, i) => (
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
          <p className="k">A conversa mais longa</p>
          <div className="big accent" style={fitStyle(r.longest.messages)}><CountUp value={r.longest.messages} /></div>
          <h2>mensagens numa conversa só</h2>
          <div className="card"><b>{r.longest.title}</b>começou em {formatDay(r.longest.date)}</div>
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
          <p className="k">Do começo ao fim</p>
          <h2>De onde você veio e para onde foi</h2>
          <div className="pair">
            <div className="card"><span className="k">Primeira do ano · {formatDay(r.first.date)}</span><b>{r.first.title}</b></div>
            <div className="card"><span className="k">Mais recente · {formatDay(r.last.date)}</span><b>{r.last.title}</b></div>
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
          <p className="k">Seu jeito de começar</p>
          <h2><TypeIn text={`“${r.topOpening.text}…”`} /></h2>
          <p>Foi assim que você abriu <CountUp value={r.topOpening.count} /> mensagens este ano.</p>
        </>
      ),
    });
  }

  slides.push({
    id: 'perfil',
    theme: THEMES.orange,
    content: (
      <>
        <p className="k">Seu perfil do ano</p>
        <h2 className="big huge">{r.profile.name}</h2>
        <p>{r.profile.description}</p>
      </>
    ),
  });

  return slides;
}
