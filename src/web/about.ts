import type { ReactNode } from 'react';

export const GROUPS = [
  { id: 'press', name: 'Press and fill in' },
  { id: 'open', name: 'Open and close' },
  { id: 'show', name: 'Show' },
  { id: 'lists', name: 'Long lists' },
  { id: 'page', name: 'The page' },
] as const;

/** What the page says about a part, in `about/`. */
export type About = {
  group: (typeof GROUPS)[number]['id'];
  title: string;
  says: ReactNode;
  /** The part is only on the page while it shows, so the HTML is that of the state with `isCopy`. */
  isDrawnLater?: true;
  /** What a page without React has to do itself. */
  withoutReact?: string;
};
