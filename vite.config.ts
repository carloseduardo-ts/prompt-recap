import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite';
import { DEFAULT_PROVIDER, PROVIDERS, providerFromPath, type Provider } from './src/lib/providers.ts';

/** SITE_URL é o endereço público do site, exigido pela prévia de links. Sem ela, os endereços ficam relativos. */
const siteUrl = (env: Record<string, string>) => (env.SITE_URL ?? '').replace(/\/+$/, '');

/** Como o public/_redirects faz na Cloudflare. */
const redirectRoot: Connect.NextHandleFunction = (req, res, next) => {
  if (req.originalUrl?.split('?')[0] !== '/') return next();
  res.writeHead(302, { Location: `/${DEFAULT_PROVIDER.id}` }).end();
};

/** O index.html é um modelo: vira uma página por provedor (claude.html, chatgpt.html), cada uma com a sua prévia de link. */
function providerPages(url: string): Plugin {
  const fill = (html: string, { id, name, color, ink }: Provider) =>
    html
      .replaceAll('__SITE_URL__', url)
      .replaceAll('__PROVIDER_ID__', id)
      .replaceAll('__PROVIDER_NAME__', name)
      .replaceAll('__COLOR__', color)
      .replaceAll('__COLOR_URL__', encodeURIComponent(color))
      .replaceAll('__INK_URL__', encodeURIComponent(ink));

  return {
    name: 'provider-pages',
    configureServer: (server) => void server.middlewares.use(redirectRoot),
    configurePreviewServer: (server) => void server.middlewares.use(redirectRoot),
    transformIndexHtml: (html, { server, originalUrl }) =>
      server ? fill(html, providerFromPath(originalUrl ?? '/')) : html,
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const template = bundle['index.html'];
        if (template?.type !== 'asset') this.error('index.html não foi gerado.');
        for (const provider of Object.values(PROVIDERS)) {
          this.emitFile({ type: 'asset', fileName: `${provider.id}.html`, source: fill(String(template.source), provider) });
        }
        delete bundle['index.html'];
      },
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), providerPages(siteUrl(loadEnv(mode, '.', '')))],
}));
