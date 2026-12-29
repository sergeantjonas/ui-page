import { ListEnd } from '@vyoh/ui/list-end';
import type { About } from '../about.ts';
import { State } from '../state.tsx';

export const about: About = {
  group: 'lists',
  title: 'End of a list',
  says: 'For what is read from new to old. It asks for more near the end, and says when that did not work.',
  withoutReact: 'A script of the page asks for more.',
};

const texts = {
  more: 'Show older',
  loading: 'Asking…',
  again: 'Try again',
  failed: () => 'The server did not answer.',
  end: 'That is all.',
  added: (count: number, total: number) => `${count} more, ${total} in all`,
};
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

export const States = () => (
  <>
    <State name="Under way">
      <ListEnd list={{ ...list, isFetchingNextPage: true }} texts={texts} />
    </State>
    <State name="Did not come">
      <ListEnd list={{ ...list, isError: true, isFetchNextPageError: true }} texts={texts} />
    </State>
  </>
);
