import { Disclosure } from '@vyoh/ui/disclosure';
import type { About } from '../about.ts';
import { Held, HOVER, State } from '../state.tsx';

export const about: About = {
  group: 'open',
  title: 'Row that opens',
  says: 'Keeps the details away until someone asks. The search of the browser finds them all the same.',
};

const One = ({ open = false }) => (
  <div className="overflow-hidden rounded-lg border bg-card">
    <Disclosure summary="Can I send it back?" open={open}>
      Yes, within 30 days.
    </Disclosure>
  </div>
);
export const States = () => (
  <>
    <State name="Open">
      <One open />
    </State>
    <State name={HOVER}>
      <Held in="hover" what="summary">
        <One />
      </Held>
    </State>
    <State name="With the focus">
      <Held in="focus-visible" what="summary">
        <One />
      </Held>
    </State>
  </>
);
