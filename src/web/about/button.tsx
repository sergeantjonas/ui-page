import { Button } from '@vyoh/ui/button';
import { Icon } from '@vyoh/ui/icon';
import { xIcon } from '@vyoh/ui/icons';
import type { About } from '../about.ts';
import { Held, HOVER, State } from '../state.tsx';

export const about: About = {
  group: 'press',
  title: 'Button',
  says: 'Starts something. While it is busy it ignores a click and keeps the focus.',
  withoutReact: 'While it is busy, the page ignores the click itself.',
};

const VARIANTS = ['primary', 'outline', 'quiet', 'danger'] as const;
const Row = ({ busy = false }) => (
  <div className="flex flex-wrap gap-3">
    {VARIANTS.map((variant) => (
      <Button key={variant} variant={variant} busy={busy}>
        Save
      </Button>
    ))}
  </div>
);
export const States = () => (
  <>
    <State name="At rest">
      <Row />
    </State>
    <State name={HOVER}>
      <Held in="hover" what="button">
        <Row />
      </Held>
    </State>
    <State name="Pressed">
      <Held in="active" what="button">
        <Row />
      </Held>
    </State>
    <State name="With the focus">
      <Held in="focus-visible" what="button">
        <Row />
      </Held>
    </State>
    <State name="Busy">
      <Row busy />
    </State>
    <State name="Only an icon, and disabled">
      <div className="flex gap-3">
        <Button variant="outline" icon aria-label="Close">
          <Icon of={xIcon} />
        </Button>
        <Button disabled>Save</Button>
      </div>
    </State>
  </>
);
