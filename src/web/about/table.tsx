import { SortHeading, Table } from '@vyoh/ui/table';
import type { ReactNode } from 'react';
import type { About } from '../about.ts';
import { Held, HOVER, State } from '../state.tsx';

export const about: About = {
  group: 'show',
  title: 'Table',
  says: 'Sorts with links, so an order can be sent to someone. On a phone the first column stays in view.',
  withoutReact:
    'Where it scrolls, a script of the page makes its frame reachable with the keyboard.',
};

const link = (props: { className: string; children: ReactNode }) => <a {...props} href="#sort" />;
const One = () => (
  <Table label="Teas">
    <thead>
      <tr>
        <SortHeading by="name" sort="name" link={link}>
          Tea
        </SortHeading>
        <SortHeading by="from" sort="name" link={link}>
          From
        </SortHeading>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Assam</th>
        <td>India</td>
      </tr>
    </tbody>
  </Table>
);
export const States = () => (
  <>
    <State name={HOVER}>
      <Held in="hover" what="a">
        <One />
      </Held>
    </State>
    <State name="With the focus">
      <Held in="focus-visible" what="a">
        <One />
      </Held>
    </State>
  </>
);
