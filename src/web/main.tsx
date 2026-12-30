import { reloadAfterDeploy, report, reportErrors } from '@vyoh/server/page';
import { type ComponentType, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { IconsPage } from './icons-page.tsx';
import { Guard, NotFound } from './instead.tsx';
import { Page } from './page.tsx';
import './styles.css';

reloadAfterDeploy();
reportErrors();

const PAGES = new Map<string, ComponentType>([
  ['/', Page],
  ['/index.html', Page],
  ['/icons', IconsPage],
]);
// The server gives this page for every address that is no file.
const Shown = PAGES.get(location.pathname.replace(/(.)\/$/, '$1')) ?? NotFound;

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
    <Guard>
      <Shown />
    </Guard>
  </StrictMode>,
);
