import { SortHeading, Table } from '@vyoh/ui/table';
import type { ReactNode } from 'react';
import { useState } from 'react';

const TEAS = [
  { name: 'Assam', from: 'India', price: 6.5 },
  { name: 'Darjeeling', from: 'India', price: 11 },
  { name: 'Sencha', from: 'Japan', price: 9.25 },
];

export function Example() {
  const [sort, setSort] = useState('name');
  const by = sort.replace('-', '') as 'name' | 'price';
  const teas = TEAS.toSorted((a, b) => (a[by] < b[by] ? -1 : 1));
  if (sort.startsWith('-')) teas.reverse();
  const link = (props: { className: string; children: ReactNode }, next: string) => (
    <a
      {...props}
      href={`#sort=${next}`}
      onClick={(event) => {
        event.preventDefault();
        setSort(next);
      }}
    />
  );
  return (
    <Table label="Teas">
      <thead>
        <tr>
          <SortHeading by="name" sort={sort} link={link}>
            Tea
          </SortHeading>
          <th scope="col">From</th>
          <SortHeading by="price" sort={sort} link={link} className="ui-number">
            Price
          </SortHeading>
        </tr>
      </thead>
      <tbody>
        {teas.map(({ name, from, price }) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td>{from}</td>
            <td className="ui-number">€ {price.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
