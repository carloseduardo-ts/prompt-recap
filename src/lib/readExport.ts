import type { Conversation } from './types';

export interface ExportData {
  conversations: Conversation[];
  /** Primeiro nome do dono da conta, quando o .zip traz o users.json. */
  firstName: string | null;
}

function firstNameFrom(json: string): string | null {
  try {
    const data = JSON.parse(json);
    const user = Array.isArray(data) ? data[0] : data;
    return user?.full_name ? String(user.full_name).trim().split(/\s+/)[0] : null;
  } catch {
    return null; // o nome é opcional; um users.json estranho não impede a retrospectiva
  }
}

function parseConversations(json: string): Conversation[] {
  let data;
  try {
    data = JSON.parse(json);
  } catch {
    throw new Error('o arquivo não é um JSON válido.');
  }
  const list = Array.isArray(data) ? data : data?.conversations;
  if (!Array.isArray(list) || !list.length) throw new Error('o arquivo não tem conversas.');
  return list.filter((c) => c && typeof c === 'object');
}

/** Lê o .zip da exportação ou um conversations.json solto. Nada sai do navegador. */
export async function readExport(file: File, onProgress: (percent: number) => void): Promise<ExportData> {
  const isZip = /\.zip$/i.test(file.name) || file.type.includes('zip');
  if (!isZip) return { conversations: parseConversations(await file.text()), firstName: null };

  const { default: JSZip } = await import('jszip');
  let zip;
  try {
    zip = await JSZip.loadAsync(await file.arrayBuffer());
  } catch {
    throw new Error('o .zip está corrompido ou incompleto.');
  }
  const conversations = zip.file(/conversations\.json$/i)[0];
  if (!conversations) throw new Error('não achei o conversations.json dentro do .zip.');
  const users = zip.file(/users\.json$/i)[0];
  const json = await conversations.async('string', (m) => onProgress(Math.round(m.percent)));
  return {
    conversations: parseConversations(json),
    firstName: users ? firstNameFrom(await users.async('string')) : null,
  };
}
