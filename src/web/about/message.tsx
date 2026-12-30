import { Button } from '@vyoh/ui/button';
import { Icon } from '@vyoh/ui/icon';
import { xIcon } from '@vyoh/ui/icons';
import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'open',
  title: 'Message',
  says: 'Says that something is done. One with a button stays until someone answers it.',
  isDrawnLater: true,
  withoutReact:
    'The list gets the attribute popover, and a script of the page adds each message and takes it away again.',
};

export const States = () => (
  <State name="Open" isCopy>
    <ol className="ui-messages">
      <li className="ui-message">
        <span>The order is gone.</span>
        <Button variant="outline">Undo</Button>
        <Button variant="quiet" icon aria-label="Close">
          <Icon of={xIcon} />
        </Button>
      </li>
    </ol>
  </State>
);
