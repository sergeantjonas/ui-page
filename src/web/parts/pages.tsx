import { Pages } from '@vyoh/ui/pages';
import { useState } from 'react';

export function Example() {
  const [page, setPage] = useState(5);
  return (
    <Pages
      page={page}
      perPage={20}
      total={1240}
      link={(props, to) => (
        <a
          {...props}
          href={`#page=${to}`}
          onClick={(event) => {
            event.preventDefault();
            setPage(to);
          }}
        />
      )}
      texts={{
        label: 'Pages',
        previous: 'Previous',
        next: 'Next',
        range: (from, to, total) => `${from} to ${to} of ${total}`,
      }}
    />
  );
}
