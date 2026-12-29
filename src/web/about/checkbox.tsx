import { Checkbox } from '@vyoh/ui/checkbox';
import type { About } from '../about.ts';
import { Held, State } from '../state.tsx';

export const about: About = {
  group: 'press',
  title: 'Checkbox',
  says: 'A yes or a no. A click on the words counts too.',
};

export const States = () => (
  <>
    <State name="With the focus">
      <Held in="focus-visible" what="input">
        <Checkbox label="Wrap it" defaultChecked />
      </Held>
    </State>
    <State name="With an error">
      <Checkbox label="I am 18 or older" error="Tick this first." />
    </State>
    <State name="Disabled">
      <Checkbox label="Wrap it" defaultChecked disabled />
    </State>
  </>
);
