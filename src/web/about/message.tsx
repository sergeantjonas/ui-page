import { Button } from '@vyoh/ui/button';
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
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="m4 4 8 8m0-8-8 8" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </Button>
      </li>
    </ol>
  </State>
);
