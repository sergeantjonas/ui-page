import { looks } from 'virtual:facts';
import { useSyncExternalStore } from 'react';

export type Look = (typeof looks)[number];

const root = document.documentElement;
/** What the switch of `@vyoh/ui` sends when it sets another mode. It also listens to it. */
const MODE = 'vyoh-mode';
const LOOK = 'look';

const read = (name: string) => getComputedStyle(root).getPropertyValue(name).trim();
const chosenMode = () => /(?:^|; )vyoh-mode=(light|dark)(?:;|$)/.exec(document.cookie)?.[1];

export const titleOf = ({ name }: Look) => name.charAt(0).toUpperCase() + name.slice(1);

/** Turns on another look, and puts it in the address so that a link shows the same. */
export function putOn(look: Look): void {
  const address = new URL(location.href);
  address.searchParams.set('look', look.name);
  history.replaceState(history.state, '', address);
  show(look);
}

function show({ name }: Look): void {
  const wasHeld = read('--only-mode') !== '';
  for (const file of document.querySelectorAll<HTMLStyleElement>('style[data-look]')) {
    file.media = file.dataset.look === name ? 'all' : 'not all';
  }
  root.dataset.look = name;

  // A look with one mode holds the page in it. The cookie counts for every site under
  // vyoh.gg, so that stays as it is, and the next look gets the choice back.
  const mode = read('--only-mode') || (wasHeld ? chosenMode() : root.dataset.mode);
  if (mode) root.dataset.mode = mode;
  else delete root.dataset.mode;

  dispatchEvent(new Event(LOOK));
  dispatchEvent(new Event(MODE));
}

// Back can lead to an address with another look, as after a link to a part.
addEventListener('popstate', () => {
  const asked = new URLSearchParams(location.search).get('look');
  const look = looks.find(({ name }) => name === asked) ?? looks[0];
  if (look && look.name !== root.dataset.look) show(look);
});

const system = matchMedia('(prefers-color-scheme: dark)');
function subscribe(changed: () => void): () => void {
  addEventListener(LOOK, changed);
  addEventListener(MODE, changed);
  system.addEventListener('change', changed);
  return () => {
    removeEventListener(LOOK, changed);
    removeEventListener(MODE, changed);
    system.removeEventListener('change', changed);
  };
}
/** One text for both, so that React sees when either changes. */
const now = () =>
  `${root.dataset.look} ${root.dataset.mode ?? (system.matches ? 'dark' : 'light')}`;

/** The look that shows, and what the page says when that look has only one mode. */
export function useLook(): { look: Look; mode: string; held: string | undefined } {
  const [name, mode = ''] = useSyncExternalStore(subscribe, now).split(' ');
  const look = looks.find((look) => look.name === name) ?? looks[0];
  if (!look) throw new Error('The page has no look.');
  const isHeld = read('--only-mode') !== '';
  const because = read('--only-mode-because').replace(/^["']|["']$/g, '');
  return { look, mode, held: isHeld ? `${titleOf(look)} is only ${mode}. ${because}` : undefined };
}

/** What someone chose with the switch, or `system`. */
export const useChoice = () => useSyncExternalStore(subscribe, () => root.dataset.mode ?? 'system');
