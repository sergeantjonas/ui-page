import { Button } from '@vyoh/ui/button';
import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'open',
  title: 'Dialog',
  says: 'A question above a page that waits. The focus stays inside, and Escape closes it.',
  isDrawnLater: true,
  withoutReact: 'A script of the page opens it with showModal().',
};

export const States = () => (
  <State name="Open" isCopy>
    <dialog className="ui-dialog" aria-labelledby="cancel-title">
      <h2 className="ui-dialog-title" id="cancel-title">
        Cancel this order?
      </h2>
      <p>Ann gets her money back within three days.</p>
      <div className="ui-dialog-buttons">
        <Button variant="outline">Keep it</Button>
        <Button variant="danger">Cancel it</Button>
      </div>
    </dialog>
  </State>
);
