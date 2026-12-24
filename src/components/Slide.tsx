import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';

const SlideActive = createContext(false);

/** Diz se o slide em volta é o que está na tela, para disparar as animações dele. */
export const useSlideActive = () => useContext(SlideActive);

export interface SlideTheme {
  bg: string;
  fg: string;
  /** Fundo claro: muda a cor de destaque e a da barra de progresso. */
  light?: boolean;
}

/** As cores de cada provedor ficam em src/styles/base.css. */
export const THEMES = {
  brand: { bg: 'var(--brand)', fg: 'var(--ink)' },
  ink: { bg: 'var(--ink)', fg: 'var(--cream)' },
  highlight: { bg: 'var(--highlight)', fg: 'var(--ink)' },
  deep: { bg: 'var(--deep)', fg: 'var(--cream)' },
  blue: { bg: 'var(--blue)', fg: 'var(--on-blue)' },
  cream: { bg: 'var(--cream)', fg: 'var(--ink)', light: true },
  red: { bg: 'var(--red)', fg: 'var(--cream)' },
  pink: { bg: 'var(--pink)', fg: 'var(--ink)' },
} satisfies Record<string, SlideTheme>;

export function Slide({ theme, active, children }: { theme: SlideTheme; active: boolean; children: ReactNode }) {
  const style = {
    background: theme.bg,
    color: theme.fg,
    '--sbg': theme.bg,
    '--accent': `var(--accent-on-${theme.light ? 'light' : 'dark'})`,
  } as CSSProperties;
  return (
    <SlideActive value={active}>
      <section className={`s${active ? ' in' : ''}`} style={style} inert={!active}>
        <div className="deco" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        {children}
      </section>
    </SlideActive>
  );
}
