import { LANGUAGES, useI18n, type Language } from '../i18n';

export function LanguageSelect() {
  const { t, language, setLanguage } = useI18n();
  return (
    <div className="language">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18" />
      </svg>
      <select aria-label={t.language} value={language} onChange={(e) => setLanguage(e.target.value as Language)}>
        {Object.entries(LANGUAGES).map(([code, label]) => (
          <option key={code} value={code} lang={code}>{label}</option>
        ))}
      </select>
      <svg className="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9.5 6 6 6-6" /></svg>
    </div>
  );
}
