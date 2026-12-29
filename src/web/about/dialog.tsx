import { Button } from '@vyoh/ui/button';
import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'open',
  title: 'Dialog',
  says: 'A question above a page that waits. The focus stays inside, and Escape closes it.',
  withoutReact: 'A script of the page opens it with showModal().',
};

export const States = () => (
  <State name="Open" isCopy>
    <dialog open className="ui-dialog static w-full" aria-label="Open, as an example">
      <p className="ui-dialog-title">Cancel this order?</p>
      <p>Ann gets her money back within three days.</p>
      <div className="ui-dialog-buttons">
        <Button variant="outline">Keep it</Button>
        <Button variant="danger">Cancel it</Button>
      </div>
    </dialog>
  </State>
);
