import { expect, it } from 'vitest';
import { providerFromPath } from './providers';

it('escolhe o provedor pelo endereço', () => {
  const ids = ['/chatgpt', '/chatgpt/?x=1', '/claude', '/', '/outro'].map((path) => providerFromPath(path).id);
  expect(ids).toEqual(['chatgpt', 'chatgpt', 'claude', 'claude', 'claude']);
});
