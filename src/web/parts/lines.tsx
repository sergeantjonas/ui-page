import { Lines } from '@vyoh/ui/lines';

const hours = Array.from({ length: 48 }, (_, hour) => hour);
/** Degrees in the store room, with an hour in which nobody measured. */
const average = hours.map((hour) =>
  hour === 30 ? null : 16 + 3 * Math.sin((hour - 8) / 3.8) + ((hour * 7) % 3) / 2,
);
const highest = average.map((value, hour) => (value === null ? null : value + 1 + (hour % 4) / 2));

const lines = [{ values: average, highest }] as const;
const limit = { value: 24, text: '24 °C, too warm for tea' };
const marks = [
  { at: 12.5, text: 'New tea came in' },
  { at: 27, text: 'The fan broke', state: 'danger' },
] as const;
const spans = [{ from: 39, until: 41, text: 'The door stood open' }];

export function Example() {
  return (
    <div className="grid gap-2 text-sm">
      <p>
        In the store room, the last two days. The fan broke on the second day, and later the door
        stood open.
      </p>
      <Lines
        label="Degrees in the store room, the last two days: 14.8 now, 22 at the most and 24 is too warm, with a broken fan and an open door on the second day"
        className="h-28"
        lines={lines}
        max={26}
        limit={limit}
        marks={marks}
        spans={spans}
        after={1}
      />
    </div>
  );
}
