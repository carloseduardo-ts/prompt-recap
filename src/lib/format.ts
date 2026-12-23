export const MONTHS_SHORT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const WEEKDAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

export const formatNumber = (n: number) => n.toLocaleString('pt-BR');

export const formatFileSize = (bytes: number) =>
  bytes < 1e6
    ? `${formatNumber(Math.ceil(bytes / 1e3))} KB`
    : `${(bytes / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB`;

export const formatDay = (d: Date) => d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });

export const periodOfDay = (hour: number) =>
  hour < 6 ? 'da madrugada' : hour < 12 ? 'da manhã' : hour < 18 ? 'da tarde' : 'da noite';
