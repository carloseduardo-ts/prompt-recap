import { useState, type DragEvent } from 'react';
import { APP_NAME } from '../lib/app';
import { formatFileSize } from '../lib/format';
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

const STEPS = ['Exporte os dados', 'Escolha o arquivo', 'Assista e poste'];

export function StartScreen({
  hidden, name, onNameChange, status, years, onPickYear, onFileChange, onGenerate, onDemo,
}: Props) {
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
        {APP_NAME}<span>edição {currentYear}</span>
      </header>
      <main>
        <div>
          <div className="year">{currentYear}</div>
          <h1>Seu ano em prompts, tela por tela</h1>
          <p className="lead">
            Uma retrospectiva das suas conversas com o Claude: temas, horários e o seu perfil do ano, num resumo animado
            para guardar e postar no Instagram.
          </p>
          <div className="panel">
            <ol className="steps">
              {STEPS.map((step, i) => (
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
                <strong>{file ? file.name : 'Escolher arquivo'}</strong>
                <small>
                  {file ? `${formatFileSize(file.size)} · pronto para gerar` : 'O .zip com as conversas, não o manifest.json'}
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
              Seu nome (opcional)
              <input
                type="text"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="Como quer aparecer na abertura"
                autoComplete="given-name"
              />
            </label>
            <div className="actions">
              <button className="primary" type="button" disabled={!file} onClick={() => file && onGenerate(file)}>
                Gerar retrospectiva
              </button>
              <button type="button" onClick={onDemo}>Ver exemplo</button>
            </div>
            <div className="status" role="status">{status}</div>
            {years.length > 0 && (
              <div className="years" role="group" aria-label="Escolha o ano">
                <span>Escolha o ano:</span>
                {years.map((y) => (
                  <button key={y} className={`btn${y === currentYear ? ' solid' : ''}`} type="button" onClick={() => onPickYear(y)}>
                    {y}
                  </button>
                ))}
              </div>
            )}
            <details className="how">
              <summary>Como pegar o arquivo</summary>
              <ol>
                <li>No Claude, abra Configurações, procure a parte de Privacidade e toque em exportar dados.</li>
                <li>
                  Abra o link que chega por e-mail e baixe o arquivo. O nome dele começa com <b>manifest</b> e termina
                  em <b>.json</b>.
                </li>
                <li>
                  Esse arquivo ainda não tem as suas conversas, só os links para baixá-las. Abra-o num editor de texto
                  ou arraste-o para uma aba do navegador.
                </li>
                <li>
                  Procure o trecho com <b>"category": "conversations"</b> e copie o endereço de <b>export_url</b> que
                  está logo acima:
                  <pre>
                    {'"export_url": "'}<mark>https://claude.ai/export/…</mark>{'",\n"category": "conversations",'}
                  </pre>
                </li>
                <li>
                  Cole o endereço no navegador em que você entrou no Claude. Ele baixa o <b>conversations-000.zip</b>.
                </li>
                <li>Escolha esse .zip aqui, sem descompactar.</li>
              </ol>
              <p>
                Os links valem por 24 horas e podem parar de funcionar depois do primeiro uso. Se não abrirem, peça uma
                nova exportação. Não compartilhe o manifest: os links levam aos seus dados.
              </p>
              <p>Se o e-mail já trouxer um .zip em vez do manifest, é só escolher ele aqui.</p>
            </details>
          </div>
          <p className="privacy">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 7V5a4 4 0 0 1 8 0v2m-9 0h10v7H3z" stroke="currentColor" strokeWidth="1.8" fill="none" />
            </svg>
            Tudo é calculado no seu aparelho. Nada é enviado.
          </p>
        </div>
        <PhonePreview />
      </main>
      <footer>Projeto independente, sem vínculo com a Anthropic. Claude é uma marca da Anthropic.</footer>
    </section>
  );
}
