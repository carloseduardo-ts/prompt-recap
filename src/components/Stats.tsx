import type { CSSProperties } from 'react';
import { useI18n } from '../i18n';
import { CountUp } from './effects';

/** Informa ao CSS quantos caracteres precisam caber, para ele limitar a fonte ou a coluna. */
export const fitStyle = (...values: string[]) =>
  ({ '--len': Math.max(...values.map((v) => v.length)) }) as CSSProperties;

/** Grade de números. Todos usam o mesmo tamanho de fonte, definido pelo mais longo. */
export function Stats({ items, animated = false }: { items: [value: number | string, label: string][]; animated?: boolean }) {
  const { formatNumber } = useI18n();
  const format = (value: number | string) => (typeof value === 'number' ? formatNumber(value) : value);
  return (
    <div className="stats" style={fitStyle(...items.map(([value]) => format(value)))}>
      {items.map(([value, label]) => (
        <div key={label}>
          <b>{animated && typeof value === 'number' ? <CountUp value={value} /> : format(value)}</b>
          {label}
        </div>
      ))}
    </div>
  );
}
