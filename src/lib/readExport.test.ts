import JSZip from 'jszip';
import { describe, expect, it } from 'vitest';
import { readExport } from './readExport';

async function zipFile(files: Record<string, string>) {
  const zip = new JSZip();
  for (const [name, content] of Object.entries(files)) zip.file(name, content);
  return new File([await zip.generateAsync({ type: 'arraybuffer' })], 'data.zip');
}
const noop = () => {};

describe('readExport', () => {
  it('lê conversas e nome do .zip', async () => {
    const file = await zipFile({ 'conversations.json': '[{"name":"a"}]', 'users.json': '[{"full_name":"Ana Souza"}]' });
    expect(await readExport(file, noop)).toEqual({ conversations: [{ name: 'a' }], firstName: 'Ana' });
  });

  it('lê o .json solto', async () => {
    const file = new File(['{"conversations":[{"name":"a"}]}'], 'conversations.json');
    expect((await readExport(file, noop)).conversations).toHaveLength(1);
  });

  it('lê a exportação do ChatGPT, mesmo dividida em partes', async () => {
    const time = Date.UTC(2026, 2, 1, 12) / 1000;
    const message = (role: string, create_time: number | null, content: object, metadata = {}) => ({
      message: { author: { role }, create_time, content, metadata },
    });
    const first = {
      title: 'Treino',
      create_time: time,
      mapping: {
        root: { message: null },
        system: message('system', null, { parts: ['instruções'] }),
        hidden: message('user', time, { parts: ['oculta'] }, { is_visually_hidden_from_conversation: true }),
        reply: message('assistant', time + 60, { parts: ['claro'] }),
        ask: message('user', time, { parts: [{ asset_pointer: 'imagem' }, 'quero correr'] }),
        empty: message('assistant', time + 70, { parts: [''] }),
        undated: message('assistant', null, { text: 'código' }),
      },
    };
    const file = await zipFile({
      'conversations-000.json': JSON.stringify([first]),
      'conversations-001.json': JSON.stringify([{ title: null, create_time: time, mapping: {} }]),
      'shared_conversations.json': '[{"id":"x"}]',
      'user.json': '{"name":"Ana Souza"}',
    });
    const { conversations, firstName } = await readExport(file, noop);
    const iso = (seconds: number) => new Date(seconds * 1000).toISOString();
    expect(firstName).toBe('Ana');
    expect(conversations).toEqual([
      {
        name: 'Treino',
        created_at: iso(time),
        chat_messages: [
          { sender: 'human', created_at: iso(time), text: 'quero correr' },
          { sender: 'assistant', created_at: iso(time), text: 'código' },
          { sender: 'assistant', created_at: iso(time + 60), text: 'claro' },
        ],
      },
      { name: undefined, created_at: iso(time), chat_messages: [] },
    ]);
  });

  it('identifica os erros', async () => {
    await expect(readExport(await zipFile({ 'x.txt': '' }), noop)).rejects.toThrow('missingConversations');
    await expect(readExport(new File(['[]'], 'a.json'), noop)).rejects.toThrow('noConversations');
    await expect(readExport(new File(['oi'], 'a.json'), noop)).rejects.toThrow('invalidJson');
    await expect(readExport(new File(['oi'], 'a.zip'), noop)).rejects.toThrow('corruptZip');
  });
});
