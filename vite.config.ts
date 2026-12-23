import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

/**
 * Endereço público do site, exigido pela prévia de links. SITE_URL tem prioridade (domínio próprio).
 * Sem ela, usa o endereço que a Cloudflare Pages informa, sem o código da publicação (abc12345.projeto.pages.dev).
 */
function siteUrl(env: Record<string, string>): string {
  const url = env.SITE_URL || env.CF_PAGES_URL?.replace(/^(https:\/\/)[0-9a-f]{8}\.(?=[^.]+\.pages\.dev)/, '$1') || '';
  return url.replace(/\/+$/, '');
}

const siteUrlInHtml = (url: string): Plugin => ({
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', url),
});

export default defineConfig(({ mode }) => ({
  plugins: [react(), siteUrlInHtml(siteUrl(loadEnv(mode, '.', '')))],
}));
