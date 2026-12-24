/** Cada provedor tem a sua rota (/claude, /chatgpt). As cores da tela ficam em src/styles/base.css. */
export const PROVIDERS = {
  claude: { id: 'claude', name: 'Claude', company: 'Anthropic', color: '#ff5a36', ink: '#1a1410' },
  chatgpt: { id: 'chatgpt', name: 'ChatGPT', company: 'OpenAI', color: '#c6ecd9', ink: '#0d1f19' },
} as const;

export type ProviderId = keyof typeof PROVIDERS;
export type Provider = (typeof PROVIDERS)[ProviderId];

export const DEFAULT_PROVIDER: Provider = PROVIDERS.claude;

/** Provedor de um endereço (ex.: /chatgpt). Aceita barra no fim e parâmetros. */
export function providerFromPath(path: string): Provider {
  const id = path.split(/[?#]/)[0].replaceAll('/', '');
  return Object.values(PROVIDERS).find((p) => p.id === id) ?? DEFAULT_PROVIDER;
}
