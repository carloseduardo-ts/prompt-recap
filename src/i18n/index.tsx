import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Provider } from '../lib/providers';
import { en } from './en';
import { es } from './es';
import { pt, type Messages } from './pt';

const MESSAGES = { pt, en, es } satisfies Record<string, (provider: Provider) => Messages>;
export type Language = keyof typeof MESSAGES;

/** Nome de cada idioma nele mesmo, para o seletor. */
export const LANGUAGES: Record<Language, string> = { pt: 'Português', en: 'English', es: 'Español' };

const FALLBACK: Language = 'en';
const STORAGE_KEY = 'language';

const isLanguage = (value: unknown): value is Language => typeof value === 'string' && Object.hasOwn(MESSAGES, value);

/** Primeiro idioma da lista (ex.: navigator.languages) que o app conhece. */
export function matchLanguage(preferred: readonly string[]): Language {
  return preferred.map((tag) => tag.toLowerCase().split('-')[0]).find(isLanguage) ?? FALLBACK;
}

function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // armazenamento bloqueado: segue com o idioma do navegador
  }
  return matchLanguage(navigator.languages);
}

/** Textos e formatação de um idioma, falando de um provedor. */
export function createI18n(language: Language, provider: Provider) {
  const t: Messages = MESSAGES[language](provider);
  const formatNumber = (n: number, options?: Intl.NumberFormatOptions) => n.toLocaleString(t.locale, options);
  return {
    language,
    provider,
    t,
    formatNumber,
    formatPercent: (fraction: number) => formatNumber(fraction, { style: 'percent' }),
    formatDay: (d: Date) => d.toLocaleDateString(t.locale, { day: 'numeric', month: 'long' }),
    formatFileSize: (bytes: number) =>
      bytes < 1e6 ? `${formatNumber(Math.ceil(bytes / 1e3))} KB` : `${formatNumber(bytes / 1e6, { maximumFractionDigits: 1 })} MB`,
  };
}

export type I18n = ReturnType<typeof createI18n>;

const I18nContext = createContext<(I18n & { setLanguage: (language: Language) => void }) | null>(null);

export function useI18n() {
  const i18n = useContext(I18nContext);
  if (!i18n) throw new Error('useI18n precisa estar dentro de I18nProvider');
  return i18n;
}

export function I18nProvider({ provider, children }: { provider: Provider; children: ReactNode }) {
  const [language, setLanguage] = useState(initialLanguage);

  const value = useMemo(
    () => ({
      ...createI18n(language, provider),
      setLanguage(next: Language) {
        setLanguage(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // sem armazenamento, a escolha vale só até fechar a página
        }
      },
    }),
    [language, provider],
  );

  useEffect(() => {
    document.documentElement.lang = value.t.locale;
    document.title = value.t.documentTitle;
  }, [value]);

  return <I18nContext value={value}>{children}</I18nContext>;
}
