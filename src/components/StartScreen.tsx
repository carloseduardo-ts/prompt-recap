import { useState, type DragEvent } from 'react';
import { useI18n } from '../i18n';
import { APP_NAME, REPOSITORY_URL } from '../lib/app';
import { LanguageSelect } from './LanguageSelect';
import { PhonePreview } from './PhonePreview';

interface Props {
  hidden: boolean;
  name: string;
  onNameChange: (name: string) => void;
  status: string;
  years: number[];
  onPickYear: (year: number) => void;
  /** Um arquivo novo foi escolhido, mas ainda não lido. */
  onFileChange: () => void;
  onGenerate: (file: File) => void;
  onDemo: () => void;
}

/** Passo das instruções que mostra o trecho do manifest. */
const MANIFEST_STEP = 3;

export function StartScreen({
  hidden, name, onNameChange, status, years, onPickYear, onFileChange, onGenerate, onDemo,
}: Props) {
  const { t: { start: t }, formatFileSize } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const currentYear = new Date().getFullYear();

  function pick(next: File | undefined) {
    if (!next) return;
    setFile(next);
    onFileChange();
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    pick(e.dataTransfer.files[0]);
  }

  return (
    <section className="start" inert={hidden}>
      <header>
        {APP_NAME}
        <div>
          <span>{t.edition(currentYear)}</span>
          <LanguageSelect />
        </div>
      </header>
      <main>
        <div>
          <div className="year">{currentYear}</div>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
          <div className="panel">
            <ol className="steps">
              {t.steps.map((step, i) => (
                <li key={step}><b>{i + 1}</b>{step}</li>
              ))}
            </ol>
            <label
              className={`drop${dragging ? ' over' : ''}${file ? ' has' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
            >
              <svg viewBox="0 0 44 44" aria-hidden="true">
                <rect width="44" height="44" rx="14" fill="#ffd23f" />
                <path d="M22 29V15m-6 6 6-6 6 6M14 31h16" stroke="#1a1410" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                <strong>{file ? file.name : t.chooseFile}</strong>
                <small>
                  {file ? t.fileReady(formatFileSize(file.size)) : t.fileHint}
                </small>
              </span>
              <input
                type="file"
                accept=".zip,.json,application/json,application/zip"
                onChange={(e) => {
                  pick(e.target.files?.[0]);
                  e.target.value = ''; // permite escolher o mesmo arquivo de novo
                }}
              />
            </label>
            <label className="field">
              {t.name}
              <input
                type="text"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder={t.namePlaceholder}
                autoComplete="given-name"
              />
            </label>
            <div className="actions">
              <button className="primary" type="button" disabled={!file} onClick={() => file && onGenerate(file)}>
                {t.generate}
              </button>
              <button type="button" onClick={onDemo}>{t.demo}</button>
            </div>
            <div className="status" role="status">{status}</div>
            {years.length > 0 && (
              <div className="years" role="group" aria-label={t.chooseYear}>
                <span>{t.chooseYear}:</span>
                {years.map((y) => (
                  <button key={y} className={`btn${y === currentYear ? ' solid' : ''}`} type="button" onClick={() => onPickYear(y)}>
                    {y}
                  </button>
                ))}
              </div>
            )}
            <details className="how">
              <summary>{t.howTitle}</summary>
              <ol>
                {t.how.map((step, i) => (
                  <li key={i}>
                    {step}
                    {i === MANIFEST_STEP && (
                      <pre>
                        {'"export_url": "'}<mark>https://claude.ai/export/…</mark>{'",\n"category": "conversations",'}
                      </pre>
                    )}
                  </li>
                ))}
              </ol>
              {t.howNotes.map((note) => <p key={note}>{note}</p>)}
            </details>
          </div>
          <p className="privacy">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 7V5a4 4 0 0 1 8 0v2m-9 0h10v7H3z" stroke="currentColor" strokeWidth="1.8" fill="none" />
            </svg>
            {t.privacy}
          </p>
        </div>
        <PhonePreview />
      </main>
      <footer>
        <p>{t.disclaimer}</p>
        <a href={REPOSITORY_URL} target="_blank" rel="noopener">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
          </svg>
          {t.sourceCode}
        </a>
      </footer>
    </section>
  );
}
