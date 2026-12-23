import type { CSSProperties } from 'react';
import { formatNumber } from '../lib/format';
import { CountUp } from './effects';

/** Informa ao CSS quantos caracteres precisam caber, para ele limitar a fonte ou a coluna. */
export const fitStyle = (...values: (number | string)[]) =>
  ({ '--len': Math.max(...values.map((v) => (typeof v === 'number' ? formatNumber(v) : v).length)) }) as CSSProperties;

/** Grade de números. Todos usam o mesmo tamanho de fonte, definido pelo mais longo. */
export function Stats({ items, animated = false }: { items: [value: number | string, label: string][]; animated?: boolean }) {
  return (
    <div className="stats" style={fitStyle(...items.map(([value]) => value))}>
      {items.map(([value, label]) => (
        <div key={label}>
          <b>{typeof value === 'string' ? value : animated ? <CountUp value={value} /> : formatNumber(value)}</b>
          {label}
        </div>
      ))}
    </div>
  );
}
