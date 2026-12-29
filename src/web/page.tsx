import { looks, sizes, version } from 'virtual:facts';
import { Disclosure } from '@vyoh/ui/disclosure';
import { Messages } from '@vyoh/ui/message';
import { ModeSwitch } from '@vyoh/ui/mode-switch';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { GROUPS } from './about.ts';
import { type Contrast, measureParts } from './contrast.ts';
import { ExampleApp } from './example-app.tsx';
import { type Look, putOn, titleOf, useLook } from './looks.ts';
import { Code, kB, PARTS, Part } from './part.tsx';

const partsOf = (group: string) => PARTS.filter(({ about }) => about.group === group);

/** What the browser measures in the look that shows. */
function useContrast(look: Look, mode: string): Record<string, Contrast> {
  const [contrast, setContrast] = useState<Record<string, Contrast>>({});
  // biome-ignore lint/correctness/useExhaustiveDependencies: another look or mode has other colours.
  useEffect(() => {
    // After the page is drawn, so that nobody waits for the numbers.
    const later = setTimeout(() => setContrast(measureParts()));
    return () => clearTimeout(later);
  }, [look, mode]);
  return contrast;
}

/**
 * Goes to the part in the address, which the browser looks for before React has drawn it.
 * The fonts and the numbers still move it after that, so this goes on until the visitor
 * does something.
 */
function usePartOfAddress(): void {
  useEffect(() => {
    const part = document.getElementById(location.hash.slice(1));
    if (!part) return;
    const moved = new ResizeObserver(() => part.scrollIntoView({ behavior: 'instant' }));
    moved.observe(document.body);
    const stop = new AbortController();
    stop.signal.addEventListener('abort', () => moved.disconnect());
    for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      addEventListener(event, () => stop.abort(), { signal: stop.signal, passive: true });
    }
    const later = setTimeout(() => stop.abort(), 5000);
    return () => {
      clearTimeout(later);
      stop.abort();
    };
  }, []);
}

export function Page() {
  usePartOfAddress();
  const { look, mode, onlyBecause } = useLook();
  const contrast = useContrast(look, mode);
  const isHeld = onlyBecause !== undefined;
  const held = isHeld ? `${titleOf(look)} is only ${mode}. ${onlyBecause}` : undefined;
  return (
    <>
      <div className="sticky top-0 z-10 border-b bg-background">
        <header className="mx-auto flex max-w-6xl items-center gap-x-6 px-4 sm:px-6">
          <p className="mr-auto font-figures text-sm max-md:hidden">@vyoh/ui {version}</p>
          {/* Scrolls when there are more looks than fit. */}
          <div className="-mx-1 min-w-0 overflow-x-auto px-1 py-2">
            <LookSwitch look={look} />
          </div>
          {!isHeld && <ModeSwitch className="shrink-0 max-sm:hidden" />}
        </header>
      </div>

      <main className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-14 px-4 pt-10 sm:px-6 sm:pt-16">
        <header className="grid gap-5">
          <h1 className="max-w-3xl text-4xl/tight text-balance sm:text-6xl/[1.05]">
            The same parts, in any look
          </h1>
          <p className="max-w-prose text-lg text-pretty text-muted-foreground">
            These are the parts that the projects on vyoh.gg share. Choose another look above: this
            whole page takes it on, and not one part changes its code.
          </p>
          {held ? <p>{held}</p> : <ModeSwitch className="justify-self-start sm:hidden" />}
        </header>

        <ExampleApp />

        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[11rem_minmax(0,1fr)]">
          <AllParts />
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-16">
            <p className="max-w-prose text-pretty text-muted-foreground">
              <strong className="font-semibold text-foreground">
                {PARTS.length} parts, together {kB(sizes.script)} of script and {kB(sizes.styles)}{' '}
                of styles.
              </strong>{' '}
              The size of a part is what it weighs on its own, compressed and without React. In a
              project it adds a little less. Text is the lowest contrast of the words in its example
              and its states, which has to be 4.5 or more. Edge is that of a field, 3 or more. What
              is disabled or busy may be paler, and does not count. Your browser measures both, in
              the look that you see.
            </p>
            {GROUPS.map(({ id, name }) => (
              <Group key={id} id={id} name={name}>
                {partsOf(id).map((part) => (
                  <Part
                    key={part.name}
                    {...part}
                    contrast={contrast[part.name]}
                    instead={part.name === 'mode-switch' ? held : undefined}
                  />
                ))}
              </Group>
            ))}
            <Group id="look" name="What a look is">
              <p className="max-w-prose text-muted-foreground">
                One file of plain CSS. This is all of {titleOf(look)}
                {isHeld ? '' : ', for light and for dark'}.
              </p>
              <div className="rounded-lg border bg-card p-4 sm:p-6">
                <Code label={`The file of ${titleOf(look)}`}>{look.css.trim()}</Code>
              </div>
            </Group>
          </div>
        </div>
        <Messages close="Close" />
      </main>

      <footer className="mx-auto mt-24 flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-3 border-t px-4 py-8 text-sm text-muted-foreground sm:px-6">
        <p>
          Made by Jonas Sergeant, <Away to="https://vyoh.gg">vyoh.gg</Away>
        </p>
        <p>
          The code of{' '}
          <Away to="https://github.com/sergeantjonas/platform/tree/main/packages/ui">
            the parts
          </Away>{' '}
          and of <Away to="https://github.com/sergeantjonas/ui-page">this page</Away>
        </p>
      </footer>
    </>
  );
}

function Away({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a href={to} className="text-foreground underline underline-offset-4">
      {children}
    </a>
  );
}

function Group({ id, name, children }: { id: string; name: string; children: ReactNode }) {
  return (
    <section
      aria-labelledby={`${id}-group`}
      className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-10"
    >
      <h2 id={`${id}-group`} className="text-3xl">
        {name}
      </h2>
      {children}
    </section>
  );
}

/** Has the form of the switch for light and dark, whose class it takes. */
function LookSwitch({ look }: { look: Look }) {
  return (
    <fieldset aria-label="Look" className="ui-mode-switch">
      {looks.map((one) => (
        <label key={one.name}>
          <input
            type="radio"
            name="look"
            checked={one.name === look.name}
            onChange={() => putOn(one)}
          />
          <span>{titleOf(one)}</span>
        </label>
      ))}
    </fieldset>
  );
}

/** Beside the parts, or on a phone in a row that opens. */
function AllParts() {
  const row = useRef<HTMLDetailsElement>(null);
  const close = () => {
    if (row.current) row.current.open = false;
  };
  return (
    <nav
      aria-label="Parts"
      className="self-start text-sm lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto"
    >
      <div className="grid gap-5 max-lg:hidden">
        <Links />
      </div>
      <div className="overflow-hidden rounded-lg border bg-card lg:hidden">
        <Disclosure ref={row} summary={`All ${PARTS.length} parts`}>
          <div className="grid grid-cols-2 gap-5 py-2">
            <Links onChoose={close} />
          </div>
        </Disclosure>
      </div>
    </nav>
  );
}

function Links({ onChoose }: { onChoose?: () => void }) {
  return GROUPS.map(({ id, name }) => (
    <div key={id} className="grid content-start gap-1.5">
      <p className="font-semibold">{name}</p>
      <ul className="grid gap-1.5 max-lg:gap-0">
        {partsOf(id).map(({ name, about }) => (
          <li key={name}>
            <a
              href={`#${name}`}
              onClick={onChoose}
              className="text-muted-foreground hover:text-foreground hover:underline max-lg:flex max-lg:min-h-11 max-lg:items-center"
            >
              {about.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  ));
}
