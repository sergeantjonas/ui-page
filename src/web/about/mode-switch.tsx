import { ModeSwitch } from '@vyoh/ui/mode-switch';
import type { About } from '../about.ts';
import { Held, HOVER, State } from '../state.tsx';

export const about: About = {
  group: 'page',
  title: 'Light and dark',
  says: 'Follows the system until someone chooses. The choice then counts for every site on vyoh.gg.',
  withoutReact: 'A script of the page sets the mode and writes the cookie.',
};

export const States = () => (
  <>
    <State name={HOVER}>
      <Held in="hover" what="input">
        <ModeSwitch />
      </Held>
    </State>
    <State name="With the focus">
      <Held in="focus-visible" what="input:checked">
        <ModeSwitch />
      </Held>
    </State>
  </>
);
