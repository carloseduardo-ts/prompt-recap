import { useRef, useState } from 'react';
import { Deck } from './components/Deck';
import { StartScreen } from './components/StartScreen';
import { useI18n } from './i18n';
import { analyze, availableYears } from './lib/analyze';
import { demoConversations } from './lib/demo';
import { ExportError, readExport, type ExportErrorCode } from './lib/readExport';
import type { Conversation, Report } from './lib/types';

interface Session {
  /** Muda a cada abertura, para a retrospectiva recomeçar do zero. */
  id: number;
  report: Report;
  demo: boolean;
}

interface Source {
  conversations: Conversation[];
  years: number[];
  demo: boolean;
}

/** Guardado sem texto pronto, para acompanhar a troca de idioma. */
type Status =
  | { type: 'loading' }
  | { type: 'opening'; percent: number }
  | { type: 'found'; count: number }
  | { type: 'failed'; reason: ExportErrorCode | 'unknown' };

export function App() {
  const { t, formatNumber } = useI18n();
  const [name, setName] = useState('');
  const [status, setStatus] = useState<Status | null>(null);
  const [source, setSource] = useState<Source | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const lastLoad = useRef(0);

  function open({ conversations, demo }: Source, year: number) {
    setSession((s) => ({ id: (s?.id ?? 0) + 1, report: analyze(conversations, year), demo }));
  }

  function begin(next: Source) {
    setSource(next);
    if (next.years.length === 1) open(next, next.years[0]);
  }

  async function load(file: File) {
    const id = ++lastLoad.current;
    const isCurrent = () => id === lastLoad.current;
    setSource(null);
    setStatus({ type: 'loading' });
    try {
      const { conversations, firstName } = await readExport(
        file,
        (percent) => isCurrent() && setStatus({ type: 'opening', percent }),
      );
      if (!isCurrent()) return;
      const years = availableYears(conversations);
      if (!years.length) throw new ExportError('noDates');
      if (firstName) setName((n) => n || firstName);
      setStatus({ type: 'found', count: conversations.length });
      begin({ conversations, years, demo: false });
    } catch (e) {
      if (isCurrent()) setStatus({ type: 'failed', reason: e instanceof ExportError ? e.code : 'unknown' });
    }
  }

  function reset() {
    lastLoad.current++; // descarta uma leitura em andamento
    setSource(null);
    setStatus(null);
  }

  function showDemo() {
    reset();
    const year = new Date().getFullYear();
    begin({ conversations: demoConversations(year, t.demo), years: [year], demo: true });
  }

  function statusText(): string {
    switch (status?.type) {
      case 'loading':
        return t.status.loading;
      case 'opening':
        return t.status.opening(status.percent);
      case 'found':
        return t.status.found(status.count, formatNumber(status.count));
      case 'failed':
        return t.status.failed(t.errors[status.reason]);
      default:
        return '';
    }
  }

  return (
    <>
      <StartScreen
        hidden={session !== null}
        name={name}
        onNameChange={setName}
        status={statusText()}
        years={source && source.years.length > 1 ? source.years : []}
        onPickYear={(year) => source && open(source, year)}
        onFileChange={reset}
        onGenerate={load}
        onDemo={showDemo}
      />
      {session && (
        <Deck
          key={session.id}
          report={session.report}
          name={name.trim()}
          demo={session.demo}
          onClose={() => setSession(null)}
        />
      )}
    </>
  );
}
