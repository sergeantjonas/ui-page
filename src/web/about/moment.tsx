import { Lines } from '@vyoh/ui/lines';
import { MomentSlider, Moments } from '@vyoh/ui/moment';
import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'show',
  title: 'One moment for all graphs',
  says: 'Pointing at a graph shows the same moment on each of them. A click or a finger keeps it, and the slider does the same for the keyboard.',
  withoutReact: 'A script of the page puts the line in its place, and changes the figures.',
};

const weeks = Array.from({ length: 30 }, (_, week) => 8 + ((week * 7) % 5));

export const States = () => (
  <State name="A graph with days of its own, which has no part in it">
    <Moments count={24}>
      <MomentSlider aria-label="Moment" say={String} />
      <Lines apart label="Deliveries of 30 weeks" lines={[{ values: weeks }]} max={20} />
    </Moments>
  </State>
);
