import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'open',
  title: 'Popover',
  says: 'More about one thing, beside its button. The page goes on.',
  withoutReact: 'A script of the page gives it its place beside the button.',
};

export const States = () => (
  <State name="Open" isCopy>
    <div className="ui-popover static">
      It left Ghent this morning, and is on its way to Bruges.
    </div>
  </State>
);
