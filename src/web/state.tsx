import { createContext, type ReactNode, useContext, useLayoutEffect, useRef } from 'react';
import { useChoice } from './looks.ts';

/** The part that the states below belong to. */
export const PartName = createContext('');

type StateProps = {
  name: string;
  /** Its HTML stands for the part, whose example shows it only later. Most are written by hand. */
  isCopy?: boolean;
  children: ReactNode;
};

/** A part in one state, to look at: nobody can use it, or get into it with the keyboard. */
export function State({ name, isCopy, children }: StateProps) {
  const part = useContext(PartName);
  return (
    <figure
      // A finger does not hover, so a phone would show the part at rest.
      className={`grid min-w-0 content-start gap-2 ${isCopy ? 'sm:col-span-2' : ''} ${name === HOVER ? '[@media(hover:none)]:hidden' : ''}`}
    >
      <figcaption className="text-sm text-muted-foreground">{name}</figcaption>
      <div role="img" aria-label="How it looks then" className="min-w-0">
        <div inert data-part={part} data-copy={isCopy}>
          {children}
        </div>
      </div>
    </figure>
  );
}

export const HOVER = 'Under the pointer';

type HeldProps = {
  in: 'hover' | 'active' | 'focus-visible';
  /** Which elements in it. */
  what: string;
  children: ReactNode;
};

/** Holds what is in it in a state, with the classes that `build/facts.ts` adds. */
export function Held({ in: state, what, children }: HeldProps) {
  const box = useRef<HTMLDivElement>(null);
  const choice = useChoice();
  // biome-ignore lint/correctness/useExhaustiveDependencies: another choice ticks another box.
  useLayoutEffect(() => {
    const held = [...(box.current?.querySelectorAll(what) ?? [])];
    for (const element of held) element.classList.add(`is-${state}`);
    return () => {
      for (const element of held) element.classList.remove(`is-${state}`);
    };
  }, [state, what, choice]);
  return <div ref={box}>{children}</div>;
}
