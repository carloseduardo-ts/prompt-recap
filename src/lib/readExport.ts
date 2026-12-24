import { fromChatGpt, isChatGpt } from './chatgptExport';
import type { Conversation } from './types';

export type ExportErrorCode = 'invalidJson' | 'noConversations' | 'corruptZip' | 'missingConversations' | 'noDates';

/** Problema no arquivo escolhido. O texto mostrado vem de src/i18n. */
export class ExportError extends Error {
  constructor(readonly code: ExportErrorCode) {
    super(code);
  }
}

export interface ExportData {
  conversations: Conversation[];
  /** Primeiro nome do dono da conta, quando o .zip traz o users.json (Claude) ou o user.json (ChatGPT). */
  firstName: string | null;
}

function firstNameFrom(json: string): string | null {
  try {
    const data = JSON.parse(json);
    const user = Array.isArray(data) ? data[0] : data;
    const name = user?.full_name ?? user?.name;
    return name ? String(name).trim().split(/\s+/)[0] : null;
  } catch {
    return null; // o nome é opcional; um users.json estranho não impede a retrospectiva
  }
}

function parseConversations(json: string): Conversation[] {
  let data;
  try {
    data = JSON.parse(json);
  } catch {
    throw new ExportError('invalidJson');
  }
  const list = Array.isArray(data) ? data : data?.conversations;
  if (!Array.isArray(list)) throw new ExportError('noConversations');
  return list.filter((c) => c && typeof c === 'object').map((c) => (isChatGpt(c) ? fromChatGpt(c) : c));
}

/** Lê o .zip da exportação, do Claude ou do ChatGPT, ou um conversations.json solto. Nada sai do navegador. */
export async function readExport(file: File, onProgress: (percent: number) => void): Promise<ExportData> {
  const data = await read(file, onProgress);
  if (!data.conversations.length) throw new ExportError('noConversations');
  return data;
}

async function read(file: File, onProgress: (percent: number) => void): Promise<ExportData> {
  const isZip = /\.zip$/i.test(file.name) || file.type.includes('zip');
  if (!isZip) return { conversations: parseConversations(await file.text()), firstName: null };

  const { default: JSZip } = await import('jszip');
  let zip;
  try {
    zip = await JSZip.loadAsync(await file.arrayBuffer());
  } catch {
    throw new ExportError('corruptZip');
  }
  // contas grandes do ChatGPT vêm divididas: conversations-000.json, conversations-001.json…
  const parts = zip.file(/(^|\/)conversations(-\d+)?\.json$/i);
  if (!parts.length) throw new ExportError('missingConversations');
  const users = zip.file(/(^|\/)users?\.json$/i)[0];
  const conversations: Conversation[] = [];
  for (const [i, part] of parts.entries()) {
    const json = await part.async('string', (m) => onProgress(Math.round((i * 100 + m.percent) / parts.length)));
    for (const conversation of parseConversations(json)) conversations.push(conversation);
  }
  return {
    conversations,
    firstName: users ? firstNameFrom(await users.async('string')) : null,
  };
}
