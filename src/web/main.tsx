import { reloadAfterDeploy, report, reportErrors } from '@vyoh/server/page';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Guard, NotFound } from './instead.tsx';
import { Page } from './page.tsx';
import './styles.css';

reloadAfterDeploy();
reportErrors();

const PAGES = ['/', '/index.html'];

const root = document.getElementById('root');
if (!root) throw new Error('index.html has no #root element.');

createRoot(root, {
  // The guard shows an error of the page in its place, and tells nobody.
  onCaughtError(error, { componentStack }) {
    console.error(error, componentStack);
    report('react', error);
  },
}).render(
  <StrictMode>
    {/* The server gives this page for every address that is no file. */}
    <Guard>{PAGES.includes(location.pathname) ? <Page /> : <NotFound />}</Guard>
  </StrictMode>,
);
