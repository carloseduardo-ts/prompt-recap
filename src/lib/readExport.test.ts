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

  it('identifica os erros', async () => {
    await expect(readExport(await zipFile({ 'x.txt': '' }), noop)).rejects.toThrow('missingConversations');
    await expect(readExport(new File(['[]'], 'a.json'), noop)).rejects.toThrow('noConversations');
    await expect(readExport(new File(['oi'], 'a.json'), noop)).rejects.toThrow('invalidJson');
    await expect(readExport(new File(['oi'], 'a.zip'), noop)).rejects.toThrow('corruptZip');
  });
});
