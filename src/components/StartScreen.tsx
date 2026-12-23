import { useState, type DragEvent } from 'react';
import { useI18n } from '../i18n';
import { APP_NAME } from '../lib/app';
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
      <footer>{t.disclaimer}</footer>
    </section>
  );
}
