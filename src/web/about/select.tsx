import { Select } from '@vyoh/ui/select';
import type { About } from '../about.ts';
import { Held, State } from '../state.tsx';

export const about: About = {
  group: 'press',
  title: 'Select',
  says: 'One choice from a list. It is the list of the browser, so a phone shows its own.',
};

const One = (props: { error?: string; disabled?: boolean }) => (
  <Select label="Deliver" {...props}>
    <option>Tomorrow</option>
  </Select>
);
export const States = () => (
  <>
    <State name="With the focus">
      <Held in="focus-visible" what="select">
        <One />
      </Held>
    </State>
    <State name="With an error">
      <One error="Nobody drives on that day." />
    </State>
    <State name="Disabled">
      <One disabled />
    </State>
  </>
);
