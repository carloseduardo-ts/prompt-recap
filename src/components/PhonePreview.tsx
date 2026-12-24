import { useI18n } from '../i18n';
import { capitalize } from '../lib/format';
import { THEMES, type SlideTheme } from './Slide';

const MONTH_HEIGHTS = [30, 45, 40, 60, 52, 70, 58, 75, 66, 100, 80, 62];
const PEAK = MONTH_HEIGHTS.indexOf(Math.max(...MONTH_HEIGHTS));

const colors = ({ bg, fg }: SlideTheme) => ({ background: bg, color: fg });

/** Celular decorativo da página inicial, que passa três telas ilustrativas em sequência. */
export function PhonePreview() {
  const { t, formatNumber } = useI18n();
  return (
    <div className="phone-wrap" aria-hidden="true">
      <div className="phone">
        <div className="screen">
          <div className="progress"><i /><i /><i /></div>
          <div className="preview" style={colors(THEMES.ink)}>
            <p>{t.slides.numbers.kicker}</p>
            <div className="number">{formatNumber(1248)}</div>
            <div className="title">{t.phone.conversations}</div>
          </div>
          <div className="preview" style={colors(THEMES.highlight)}>
            <p>{t.slides.month.kicker}</p>
            <div className="title">{capitalize(t.slides.month.title(t.months[PEAK]))}</div>
            <div className="mini">
              {MONTH_HEIGHTS.map((h, i) => (
                <i key={i} className={i === PEAK ? 'top' : ''} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="preview" style={colors(THEMES.blue)}>
            <p>{t.slides.profile.kicker}</p>
            <div className="title large">{t.profiles.study.name}</div>
            <p className="note">{t.phone.profileNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
