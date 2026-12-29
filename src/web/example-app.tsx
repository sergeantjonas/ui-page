import { dates, en } from '@vyoh/server/dates';
import { Bar } from '@vyoh/ui/bars';
import { Button } from '@vyoh/ui/button';
import { Checkbox } from '@vyoh/ui/checkbox';
import { Dialog } from '@vyoh/ui/dialog';
import { TextArea } from '@vyoh/ui/field';
import { tell } from '@vyoh/ui/message';
import { RelativeTime } from '@vyoh/ui/relative-time';
import { Select } from '@vyoh/ui/select';
import { SortHeading, Table } from '@vyoh/ui/table';
import { type ReactNode, useState } from 'react';

const { ago } = dates('Europe/Brussels', en);
const minutes = (count: number) => new Date(Date.now() - count * 60_000);
const ORDERS = [
  { name: 'Ann', what: 'Darjeeling, 250 g', at: minutes(4), packed: 1, of: 3, state: 'packing' },
  { name: 'Ben', what: 'Sencha and a pot', at: minutes(50), packed: 2, of: 2, state: 'ready' },
  { name: 'Chloé', what: 'Assam, 1 kg', at: minutes(60 * 27), packed: 0, of: 1, state: 'late' },
];
const STATES = { packing: 'text-muted-foreground', ready: 'text-success', late: 'text-warning' };

/** A small screen as an app would have it, from the shared parts only. */
export function ExampleApp() {
  const [sort, setSort] = useState('-at');
  const [removed, setRemoved] = useState<string[]>([]);
  const [asked, setAsked] = useState<string>();
  const by = sort.replace('-', '') as 'name' | 'at';
  const orders = ORDERS.filter(({ name }) => !removed.includes(name)).toSorted((a, b) =>
    a[by] < b[by] ? -1 : 1,
  );
  if (sort.startsWith('-')) orders.reverse();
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
  const close = () => setAsked(undefined);
  return (
    <section
      aria-labelledby="example-app"
      className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 rounded-xl border bg-card p-4 sm:p-6"
    >
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="example-app" className="text-xl">
          Open orders
        </h2>
        <p className="text-sm text-muted-foreground">An example: a tea shop that does not exist</p>
      </header>
      <Table label="Orders" className="relative">
        <thead>
          <tr>
            <SortHeading by="name" sort={sort} link={link}>
              For
            </SortHeading>
            <th scope="col">What</th>
            <SortHeading by="at" sort={sort} link={link} descendingFirst>
              Came in
            </SortHeading>
            <th scope="col">Packed</th>
            <th scope="col">
              <span className="ui-only-read">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map(({ name, what, at, packed, of, state }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{what}</td>
              <td className="whitespace-nowrap">
                <RelativeTime at={at} ago={ago} />
              </td>
              <td className="whitespace-nowrap">
                {packed} of {of},{' '}
                <span className={STATES[state as keyof typeof STATES]}>{state}</span>
                <Bar value={packed} max={of} />
              </td>
              <td>
                <Button variant="quiet" onClick={() => setAsked(name)}>
                  Cancel<span className="ui-only-read"> the order of {name}</span>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Dialog title={`Cancel the order of ${asked}?`} open={asked !== undefined} onClose={close}>
        <div className="grid gap-4">
          <Select label="Why" defaultValue="sold">
            <option value="sold">Sold out</option>
            <option value="asked">They asked for it</option>
          </Select>
          <TextArea label="A word for the customer" rows={2} />
          <Checkbox label="Give the money back" defaultChecked />
          <div className="ui-dialog-buttons">
            <Button variant="outline" onClick={close}>
              Keep it
            </Button>
            <Button
              onClick={() => {
                const was = asked;
                if (was) setRemoved((all) => [...all, was]);
                close();
                tell(`The order of ${was} is cancelled.`, {
                  label: 'Undo',
                  onClick: () => setRemoved((all) => all.filter((name) => name !== was)),
                });
              }}
            >
              Cancel the order
            </Button>
          </div>
        </div>
      </Dialog>
    </section>
  );
}
