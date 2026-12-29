import { Lines } from '@vyoh/ui/lines';
import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'show',
  title: 'Lines over time',
  says: 'One or two lines, with their highest, a limit, and what happened when. Where nothing was measured it leaves a gap, and a screen reader gets one sentence that the app writes.',
  withoutReact: 'The page draws the lines itself, in steps from the left and in 100 from the top.',
};

const days = Array.from({ length: 30 }, (_, day) => day);
const inShop = days.map((day) => 30 + 8 * Math.sin(day / 2) + ((day * 7) % 5));
const online = days.map((day) => 12 + day / 3 + ((day * 5) % 4));
const boxes = days.map((day) => (day < 6 ? null : 40 + day));

const orders = [
  { name: 'In the shop', values: inShop },
  { name: 'Online', values: online },
] as const;
const inStore = [{ values: boxes }] as const;

export const States = () => (
  <>
    <State name="Two lines">
      <Lines label="Orders of a month, in the shop and online" lines={orders} max={50} />
    </State>
    <State name="How it goes on">
      <Lines
        label="Boxes in the store room: 69 of 90, and full in about three weeks"
        lines={inStore}
        max={100}
        limit={{ value: 90, text: '90 boxes' }}
        first={6}
        after={24}
        ahead={{ at: 50.5, to: 90, state: 'warning' }}
      />
    </State>
  </>
);
