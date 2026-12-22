import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';

const SlideActive = createContext(false);

/** Diz se o slide em volta é o que está na tela, para disparar as animações dele. */
export const useSlideActive = () => useContext(SlideActive);

export interface SlideTheme {
  bg: string;
  fg: string;
}

export function Slide({ theme, active, children }: { theme: SlideTheme; active: boolean; children: ReactNode }) {
  const style = { background: theme.bg, color: theme.fg, '--sbg': theme.bg } as CSSProperties;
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
