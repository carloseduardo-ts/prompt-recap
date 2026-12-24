import '@fontsource/archivo-black/400.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import './styles/base.css';
import './styles/start.css';
import './styles/deck.css';
import './styles/modal.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { I18nProvider } from './i18n';
import { providerFromPath } from './lib/providers';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider provider={providerFromPath(location.pathname)}>
      <App />
    </I18nProvider>
  </StrictMode>,
);
