import { useRef, useState } from 'react';
import { Deck } from './components/Deck';
import { StartScreen } from './components/StartScreen';
import { analyze, availableYears } from './lib/analyze';
import { demoConversations } from './lib/demo';
import { formatNumber } from './lib/format';
import { readExport } from './lib/readExport';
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

export function App() {
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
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
    setStatus('Juntando suas melhores conversas…');
    try {
      const { conversations, firstName } = await readExport(file, (p) => isCurrent() && setStatus(`Abrindo… ${p}%`));
      if (!isCurrent()) return;
      const years = availableYears(conversations);
      if (!years.length) throw new Error('não encontrei mensagens com data nesse arquivo.');
      if (firstName) setName((n) => n || firstName);
      setStatus(`${formatNumber(conversations.length)} conversas encontradas.`);
      begin({ conversations, years, demo: false });
    } catch (e) {
      if (isCurrent()) setStatus(`Não consegui ler: ${e instanceof Error ? e.message : 'arquivo inválido.'}`);
    }
  }

  function reset() {
    lastLoad.current++; // descarta uma leitura em andamento
    setSource(null);
    setStatus('');
  }

  function showDemo() {
    reset();
    const year = new Date().getFullYear();
    begin({ conversations: demoConversations(year), years: [year], demo: true });
  }

  return (
    <>
      <StartScreen
        hidden={session !== null}
        name={name}
        onNameChange={setName}
        status={status}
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
