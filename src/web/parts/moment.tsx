import { Button } from '@vyoh/ui/button';
import { Lines, type Values } from '@vyoh/ui/lines';
import { MomentSlider, Moments, useKeptMoment, useMoment } from '@vyoh/ui/moment';
import { type MouseEvent, type RefObject, useRef } from 'react';

const hours = Array.from({ length: 24 }, (_, hour) => hour);
const visitors = hours.map((hour) => Math.max(0, Math.round(20 * Math.sin((hour - 4) / 7))));
const orders = visitors.map((count, hour) => Math.round(count / 3) + (count > 0 ? hour % 2 : 0));
const lines = { visitors: [{ values: visitors }], orders: [{ values: orders }] } as const;

const say = (hour: number | null) => (hour === null ? 'Now' : `${hour}:00 to ${hour + 1}:00`);
const When = () => <span>{say(useMoment())}</span>;
/** Only this is drawn again when the moment moves, and no graph. */
const Figure = ({ values }: { values: Values }) => (
  <span className="font-figures">{values[useMoment() ?? values.length - 1]}</span>
);

function BackToNow({ slider }: { slider: RefObject<HTMLInputElement | null> }) {
  const [kept, keep] = useKeptMoment();
  const back = (event: MouseEvent<HTMLButtonElement>) => {
    keep(null);
    // This button switches itself off, so someone with a keyboard needs another place.
    if (event.currentTarget.matches(':focus-visible')) slider.current?.focus();
  };
  return (
    <Button variant="outline" disabled={kept === null} onClick={back}>
      Back to now
    </Button>
  );
}

export function Example() {
  const slider = useRef<HTMLInputElement>(null);
  return (
    <Moments count={24} className="grid gap-3 text-sm">
      <div className="flex items-center justify-between gap-3">
        <When />
        <BackToNow slider={slider} />
      </div>
      <MomentSlider ref={slider} aria-label="Moment on both graphs" say={say} />
      <div className="grid gap-1">
        <p>
          Visitors: <Figure values={visitors} />
        </p>
        <Lines label="Visitors of today: 8 now, 20 at the most" lines={lines.visitors} max={20} />
      </div>
      <div className="grid gap-1">
        <p>
          Orders: <Figure values={orders} />
        </p>
        <Lines label="Orders of today: 4 now, 8 at the most" lines={lines.orders} max={20} />
      </div>
    </Moments>
  );
}
