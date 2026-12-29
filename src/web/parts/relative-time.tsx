import { dates, en } from '@vyoh/server/dates';
import { RelativeTime } from '@vyoh/ui/relative-time';

const { ago } = dates('Europe/Brussels', en);
const opened = new Date();

export function Example() {
  return (
    <p>
      You opened this page <RelativeTime at={opened} ago={ago} />.
    </p>
  );
}
