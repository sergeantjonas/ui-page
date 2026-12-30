import { icons } from 'virtual:icons';
import { Icon } from '@vyoh/ui/icon';
import { searchIcon } from '@vyoh/ui/icons';
import { ListEnd } from '@vyoh/ui/list-end';
import { Fragment, memo, useMemo, useState } from 'react';
import { Away } from './links.tsx';
import { useSay } from './say.ts';

const AT_ONCE = 240;
const TEXTS = {
  more: 'Show more',
  loading: 'Getting more…',
  again: 'Try again',
  failed: () => 'That did not work.',
  added: (count: number, total: number) => `${count} more, ${total} in all`,
};
/** All icons are here already, so nothing is ever under way and nothing fails. */
const HERE = {
  error: null,
  errorUpdateCount: 0,
  isError: false,
  isFetching: false,
  isFetchingNextPage: false,
  isFetchNextPageError: false,
  isPaused: false,
  isPlaceholderData: false,
  refetch: () => {},
};

const NAMES = icons.map(([name, path]) => ({
  name,
  path,
  full: name.toLowerCase(),
  plain: name.replace(/Icon$/, '').toLowerCase(),
}));

/**
 * The icons with every word in their name, the closest first. It takes a name as Lucide
 * writes it, `arrow-up-right`, and as a project does, `arrowUpRightIcon`, also before that
 * is whole.
 */
function find(asked: string) {
  const words = asked
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const whole = words.join('');
  const distance = ({ plain, full }: (typeof NAMES)[number]) =>
    plain === whole || full === whole ? 0 : full.startsWith(whole) ? 1 : 2;
  return NAMES.filter(
    ({ plain, full }) => words.every((word) => plain.includes(word)) || full.startsWith(whole),
  ).toSorted((a, b) => distance(a) - distance(b));
}

/** Breaks between its words where it is too long for its place, and copies without a space. */
const Name = ({ children }: { children: string }) =>
  children.split(/(?=[A-Z])/).map((word, i) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the words of a name never change.
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {word}
    </Fragment>
  ));

// `memo`, because what is said changes the page around it, and not the icons.
export default memo(function IconSearch({ say }: { say: (text: string) => void }) {
  const [asked, setAsked] = useState('');
  const [count, setCount] = useState(AT_ONCE);
  const found = useMemo(() => find(asked), [asked]);
  const shown = found.slice(0, count);
  const total = found.length === 1 ? '1 icon' : `${found.length.toLocaleString('en')} icons`;
  // With the words, or a next search with as many icons would say nothing.
  const words = asked.trim();
  useSay(words ? `${total} for ${words}` : total, say, 700);
  return (
    <div className="grid min-h-dvh content-start gap-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="relative w-full max-w-md">
          <Icon
            of={searchIcon}
            className="pointer-events-none absolute inset-y-0 left-3 my-auto text-muted-foreground"
          />
          <input
            type="search"
            aria-label="Search by name"
            placeholder="Search by name"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            value={asked}
            onChange={({ target }) => {
              setAsked(target.value);
              setCount(AT_ONCE);
            }}
            // A look can give a field no room at its sides, and the icon needs it.
            className="ui-input pl-10!"
          />
        </div>
        <p className="text-sm text-muted-foreground">{total}</p>
      </div>
      {found.length === 0 ? (
        <p className="max-w-prose">
          No icon has this in its name. <Away to="https://lucide.dev/icons">Lucide itself</Away>{' '}
          also searches by what an icon stands for.
        </p>
      ) : (
        <ul
          aria-label="Icons"
          className="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-x-3 gap-y-8"
        >
          {shown.map(({ name, path }) => (
            <li key={name} className="grid content-start justify-items-center gap-2 text-center">
              <Icon of={path} className="text-2xl" />
              {/* One click selects the whole name. */}
              <span className="min-w-0 text-xs wrap-anywhere text-muted-foreground select-all">
                <Name>{name}</Name>
              </span>
            </li>
          ))}
        </ul>
      )}
      <ListEnd
        key={asked}
        list={{
          ...HERE,
          data: shown,
          hasNextPage: count < found.length,
          fetchNextPage: () => setCount((now) => now + AT_ONCE),
        }}
        texts={TEXTS}
      />
    </div>
  );
});
