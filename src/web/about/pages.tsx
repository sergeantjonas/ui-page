import { Pages, type PagesProps } from '@vyoh/ui/pages';
import type { About } from '../about.ts';
import { Held, HOVER, State } from '../state.tsx';

export const about: About = {
  group: 'lists',
  title: 'Numbered pages',
  says: 'For a table that someone searches and comes back to. Next stays in its place, so it can be pressed again and again.',
};

const some: Omit<PagesProps, 'page'> = {
  perPage: 20,
  total: 100,
  link: (props, page) => <a {...props} href={`#page=${page}`} />,
  texts: {
    label: 'Pages',
    previous: 'Previous',
    next: 'Next',
    range: (from, to, total) => `${from} to ${to} of ${total}`,
  },
};
export const States = () => (
  <>
    <State name="At the first page">
      <Pages {...some} page={1} />
    </State>
    <State name={HOVER}>
      <Held in="hover" what="a">
        <Pages {...some} page={2} />
      </Held>
    </State>
    <State name="With the focus">
      <Held in="focus-visible" what="a">
        <Pages {...some} page={3} />
      </Held>
    </State>
  </>
);
