import { Button } from '@vyoh/ui/button';
import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'open',
  title: 'Message',
  says: 'Says that something is done. One with a button stays until someone answers it.',
  withoutReact: 'A script of the page adds each message, and takes it away again.',
};

export const States = () => (
  <State name="Open" isCopy>
    <ol className="ui-messages static">
      <li className="ui-message">
        <span>The order is gone.</span>
        <Button variant="outline">Undo</Button>
      </li>
    </ol>
  </State>
);
