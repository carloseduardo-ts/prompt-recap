import { useState, type DragEvent } from 'react';
import { StartArt } from './StartArt';

interface Props {
  hidden: boolean;
  name: string;
  onNameChange: (name: string) => void;
  status: string;
  years: number[];
  onPickYear: (year: number) => void;
  onFile: (file: File) => void;
  onDemo: () => void;
}

export function StartScreen({ hidden, name, onNameChange, status, years, onPickYear, onFile, onDemo }: Props) {
  const [dragging, setDragging] = useState(false);
  const currentYear = new Date().getFullYear();

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) onFile(file);
  }

  return (
    <section className="start" inert={hidden}>
      <header>Retrospectiva Claude</header>
      <main>
        <div>
          <h1>Seu ano com o Claude</h1>
          <p>
            Carregue o arquivo da exportação de dados e veja, tela por tela, como foi o seu ano de conversas. Tudo é
            calculado aqui no seu aparelho: o arquivo não é enviado para lugar nenhum.
          </p>
          <label
            className={`drop${dragging ? ' over' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            <strong>Escolha o arquivo exportado</strong>
            Aceita o .zip inteiro ou só o conversations.json
            <input
              type="file"
              accept=".zip,.json,application/json,application/zip"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onFile(file);
                e.target.value = ''; // permite escolher o mesmo arquivo de novo
              }}
            />
          </label>
          <div className="row">
            <label>
              Seu nome (opcional)
              <input
                type="text"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="Como quer aparecer na abertura"
                autoComplete="given-name"
              />
            </label>
            <button className="btn" type="button" onClick={onDemo}>
              Ver com dados de exemplo
            </button>
          </div>
          <div className="status" role="status">
            {status}
          </div>
          {years.length > 0 && (
            <div className="row" role="group" aria-label="Escolha o ano">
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
              <li>No Claude, abra Configurações e procure a parte de Privacidade.</li>
              <li>Toque em exportar dados.</li>
              <li>Você recebe um link por e-mail; baixe o .zip e escolha ele aqui.</li>
            </ol>
          </details>
        </div>
        <StartArt />
      </main>
    </section>
  );
}
