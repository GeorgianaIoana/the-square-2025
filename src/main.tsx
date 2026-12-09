import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { LanguageProvider } from './contexts/LanguageContext';

const container = document.getElementById('root')!;
// The prerendered page HTML, shown while a lazily loaded page chunk downloads
// (otherwise React would briefly swap it for a spinner and the layout would jump).
const initialHtml = container.innerHTML.trim() || undefined;

createRoot(container).render(
  <StrictMode>
    <LanguageProvider>
      <App initialHtml={initialHtml} />
    </LanguageProvider>
  </StrictMode>
);
