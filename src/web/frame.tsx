import { looks, version } from 'virtual:facts';
import { Choice } from '@vyoh/ui/choice';
import { ModeSwitch } from '@vyoh/ui/mode-switch';
import type { ReactNode } from 'react';
import { putOn, titleOf, useLook } from './looks.ts';

const LOOKS = looks.map((look) => ({ value: look.name, text: titleOf(look) }));

type FrameProps = {
  title: string;
  /** Above the title, such as the way back. */
  above?: ReactNode;
  says: ReactNode;
  children: ReactNode;
};

/** The bar with both switches, and the top of a page. */
export function Frame({ title, above, says, children }: FrameProps) {
  const { look, held } = useLook();
  const choose = (name: string) => {
    const next = looks.find((one) => one.name === name);
    if (next) putOn(next);
  };
  return (
    <>
      <div className="sticky top-0 z-10 border-b bg-background">
        <header className="mx-auto flex max-w-6xl items-center gap-x-6 px-4 sm:px-6">
          <p className="mr-auto font-figures text-sm max-md:hidden">@vyoh/ui {version}</p>
          {/* Scrolls when there are more looks than fit. */}
          <div className="-mx-1 min-w-0 overflow-x-auto px-1 py-2">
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
