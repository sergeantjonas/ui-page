import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'open',
  title: 'Tooltip',
  says: 'A few words about a button, for a mouse, the keyboard and a screen reader. A finger does not hover, so it never holds the only copy of something.',
  withoutReact: 'A script of the page shows it and gives it its place.',
};

export const States = () => (
  <State name="Open" isCopy>
    <span className="ui-tooltip static">Goes for good in 30 days</span>
  </State>
);
