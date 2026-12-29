import { NoAnswer } from '@vyoh/ui/no-answer';
import { createRef } from 'react';
import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'show',
  title: 'No answer yet',
  says: 'In the place of what a page asks for, until it is there. It says when that did not come, with a button that asks again.',
  isDrawnLater: true,
  withoutReact:
    'A script of the page asks again, says so meanwhile, and moves the focus when the button goes.',
};

const texts = {
  loading: 'Asking…',
  again: 'Try again',
  failed: () => 'The server did not answer.',
};
const query = {
  error: null,
  errorUpdateCount: 0,
  isFetching: true,
  isPaused: false,
  refetch: () => {},
};
const nowhere = createRef<HTMLElement>();

export const States = () => (
  <>
    <State name="Under way">
      <NoAnswer query={query} texts={texts} focus={nowhere} />
    </State>
    <State name="Asked again">
      <NoAnswer query={{ ...query, errorUpdateCount: 1 }} texts={texts} focus={nowhere} />
    </State>
    <State name="Did not come" isCopy>
      <NoAnswer
        query={{ ...query, isFetching: false, errorUpdateCount: 1 }}
        texts={texts}
        focus={nowhere}
      />
    </State>
  </>
);
