import { IconButton } from '@vyoh/ui/icon-button';
import { xIcon } from '@vyoh/ui/icons';
import type { About } from '../about.ts';
import { Held, HOVER, State } from '../state.tsx';

export const about: About = {
  group: 'press',
  title: 'Button with only an icon',
  says: 'For what everyone knows without a word, such as a cross. Its name is there for a screen reader, and as a tooltip for a mouse and the keyboard. A phone shows no tooltip.',
  withoutReact: 'A script of the page shows the tooltip and gives it its place.',
};

const close = <IconButton icon={xIcon} label="Close" />;
export const States = () => (
  <>
    <State name={HOVER}>
      <Held in="hover" what="button">
        {close}
      </Held>
    </State>
    <State name="With the focus">
      <Held in="focus-visible" what="button">
        {close}
      </Held>
    </State>
    <State name="As an outline">
      <IconButton icon={xIcon} label="Close" variant="outline" />
    </State>
    <State name="Its tooltip" isCopy>
      <span className="ui-tooltip">Close</span>
    </State>
  </>
);
