import { Button } from '@vyoh/ui/button';
import { NoAnswer } from '@vyoh/ui/no-answer';
import { useRef, useState } from 'react';

const texts = {
  loading: 'Asking…',
  again: 'Try again',
  failed: () => 'The server did not answer.',
};

export function Example() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [answers, setAnswers] = useState(0);
  const [isFetching, setFetching] = useState(false);
  const ask = () => {
    setFetching(true);
    setTimeout(() => {
      setFetching(false);
      setAnswers((count) => count + 1);
    }, 800);
  };
  // As `useQuery` of TanStack Query gives it. Here the first try fails and the second works.
  const query = {
    error: answers === 1 && !isFetching ? new Error('No answer.') : null,
    errorUpdateCount: answers,
    isFetching,
    isPaused: false,
    refetch: ask,
  };
  return (
    <div className="grid justify-items-start gap-3">
      <h4 ref={heading} tabIndex={-1} className="font-medium outline-none">
        Order 40
      </h4>
      {answers > 1 ? (
        <p>Two tins of green tea, for Ann.</p>
      ) : answers === 1 || isFetching ? (
        <NoAnswer query={query} texts={texts} focus={heading} />
      ) : (
        <Button
          variant="outline"
          onClick={() => {
            ask();
            // This button goes, so the focus needs another place.
            heading.current?.focus();
          }}
        >
          Ask for it
        </Button>
      )}
    </div>
  );
}
