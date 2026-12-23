import type { CSSProperties } from 'react';

const MONTH_HEIGHTS = [30, 45, 40, 60, 52, 70, 58, 75, 66, 100, 80, 62];
const PEAK = MONTH_HEIGHTS.indexOf(Math.max(...MONTH_HEIGHTS));

const colors = (background: string, color: string): CSSProperties => ({ background, color });

/** Celular decorativo da página inicial, que passa três telas ilustrativas em sequência. */
export function PhonePreview() {
  return (
    <div className="phone-wrap" aria-hidden="true">
      <div className="phone">
        <div className="screen">
          <div className="progress"><i /><i /><i /></div>
          <div className="preview" style={colors('#1a1410', '#fff7ef')}>
            <p>Em números</p>
            <div className="number">1.248</div>
            <div className="title">conversas trocadas</div>
          </div>
          <div className="preview" style={colors('#ffd23f', '#1a1410')}>
            <p>Seu mês mais ativo</p>
            <div className="title">Outubro foi o seu pico</div>
            <div className="mini">
              {MONTH_HEIGHTS.map((h, i) => (
                <i key={i} className={i === PEAK ? 'top' : ''} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="preview" style={colors('#2f6bff', '#fff7ef')}>
            <p>Seu perfil do ano</p>
            <div className="title large">Modo Estudo</div>
            <p className="note">Livros, leis e prazos.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
