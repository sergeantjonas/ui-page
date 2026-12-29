import { ListEnd } from '@vyoh/ui/list-end';
import { useState } from 'react';

const texts = {
  more: 'Show older',
  loading: 'Asking…',
  again: 'Try again',
  failed: () => 'The server did not answer.',
  end: 'That is all.',
  added: (count: number, total: number) => `${count} more, ${total} in all`,
};
// As `useInfiniteQuery` of TanStack Query gives it.
const list = {
  data: [1] as unknown[],
  error: null,
  isError: false,
  isPaused: false,
  isPlaceholderData: false,
  hasNextPage: true,
  isFetching: false,
  isFetchingNextPage: false,
  isFetchNextPageError: false,
  errorUpdateCount: 0,
  fetchNextPage: () => {},
  refetch: () => {},
};

export function Example() {
  const [count, setCount] = useState(2);
  const days = Array.from({ length: count }, (_, i) => `Order ${40 - i}`);
  return (
    <div className="grid gap-3">
      <ul className="divide-y border-y">
        {days.map((day) => (
          <li key={day} className="py-2">
            {day}
          </li>
        ))}
      </ul>
      <ListEnd
        list={{
          ...list,
          data: days,
          hasNextPage: count < 6,
          fetchNextPage: () => setCount(count + 2),
        }}
        texts={texts}
        onlyByHand
      />
    </div>
  );
}
