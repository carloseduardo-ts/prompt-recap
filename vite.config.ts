import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

/** SITE_URL é o endereço público do site, exigido pela prévia de links. Sem ela, os endereços ficam relativos. */
const siteUrl = (env: Record<string, string>) => (env.SITE_URL ?? '').replace(/\/+$/, '');

const siteUrlInHtml = (url: string): Plugin => ({
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', url),
});

export default defineConfig(({ mode }) => ({
  plugins: [react(), siteUrlInHtml(siteUrl(loadEnv(mode, '.', '')))],
}));
