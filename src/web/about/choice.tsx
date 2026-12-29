import { Choice } from '@vyoh/ui/choice';
import type { About } from '../about.ts';
import { Held, HOVER, State } from '../state.tsx';

export const about: About = {
  group: 'press',
  title: 'Choice',
  says: 'One out of a few that all stay in view, such as a period. For more than four there is the select.',
};

const options = [
  { value: 'day', text: 'Day' },
  { value: 'week', text: 'Week' },
] as const;
const period = <Choice label="Period" options={options} value="day" onChange={() => {}} />;

export const States = () => (
  <>
    <State name={HOVER}>
      <Held in="hover" what="input">
        {period}
      </Held>
    </State>
    <State name="With the focus">
      <Held in="focus-visible" what="input:checked">
        {period}
      </Held>
    </State>
  </>
);
