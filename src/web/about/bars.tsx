import { Bars } from '@vyoh/ui/bars';
import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'show',
  title: 'Bars',
  says: 'A few values after each other, or how much of a whole is used. Every value is there as text, and a bad one has a shape as well as a colour.',
};

const month = Array.from({ length: 30 }, (_, day) => {
  const value = 12 + ((day * 7) % 19);
  return { label: `${day + 1} Dec`, value, text: String(value) };
});
export const States = () => (
  <State name="Too many for a word each">
    <Bars label="Orders of a month" bars={month} />
  </State>
);
