import { looks } from 'virtual:facts';
import { Choice } from '@vyoh/ui/choice';
import { ModeSwitch } from '@vyoh/ui/mode-switch';
import { type ReactNode, useEffect, useRef } from 'react';
import { putOn, titleOf, useLook } from './looks.ts';

const LOOKS = looks.map((look) => ({ value: look.name, text: titleOf(look) }));

type FrameProps = {
  title: string;
  /** Above the title, such as the way back. */
  above?: ReactNode;
  says: ReactNode;
  children: ReactNode;
};

/**
 * Brings the chosen name to the middle of a row that is too narrow for all of them, when it is
 * not in view. Otherwise it stays below the finger that chose it. The names get another width
 * when the font of the look arrives, and the row when a phone is turned.
 */
function useChosenInView(chosen: string) {
  const row = useRef<HTMLDivElement>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: another look has another name to show.
  useEffect(() => {
    const names = row.current?.firstElementChild;
    if (!row.current || !names) return;
    const moved = new ResizeObserver(() => {
      const name = row.current?.querySelector('label:has(:checked)')?.getBoundingClientRect();
      const box = row.current?.getBoundingClientRect();
      // Not `scrollIntoView`, which may scroll the page as well.
      if (name && box && (name.left < box.left || name.right > box.right)) {
        row.current?.scrollBy({ left: name.x + name.width / 2 - box.x - box.width / 2 });
      }
    });
    moved.observe(row.current);
    moved.observe(names);
    return () => moved.disconnect();
  }, [chosen]);
  return row;
}

/** The bar with both switches, and the top of a page. */
export function Frame({ title, above, says, children }: FrameProps) {
  const { look, held } = useLook();
  const row = useChosenInView(look.name);
  const choose = (name: string) => {
    const next = looks.find((one) => one.name === name);
    if (next) putOn(next);
  };
  return (
    <>
      <div className="sticky top-0 z-10 border-b bg-background">
        {/* As wide as the page below, and further to the right when the names need it. */}
        <header className="ml-[max(0px,50%-36rem)] flex w-fit max-w-[min(100%,50%+36rem)] min-w-[min(100%,72rem)] items-center gap-x-4 px-4 sm:px-6">
          {/* Scrolls when there are more looks than fit. */}
          <div ref={row} className="mr-auto -ml-1 min-w-0 overflow-x-auto px-1 py-2">
            <Choice label="Look" options={LOOKS} value={look.name} onChange={choose} />
          </div>
          {!held && <ModeSwitch className="shrink-0 max-sm:hidden" />}
        </header>
      </div>

      <main className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-14 px-4 pt-10 sm:px-6 sm:pt-16">
        <header className="grid gap-5">
          {above}
          <h1 className="max-w-3xl text-4xl/tight text-balance sm:text-6xl/[1.05]">{title}</h1>
          <p className="max-w-prose text-lg text-pretty text-muted-foreground">{says}</p>
          {held ? <p>{held}</p> : <ModeSwitch className="justify-self-start sm:hidden" />}
        </header>
        {children}
      </main>
    </>
  );
}
