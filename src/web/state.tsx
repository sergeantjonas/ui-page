import { createContext, type ReactNode, useContext } from 'react';

/** The part that the states below belong to. */
export const PartName = createContext('');

type StateProps = {
  name: string;
  /** Written by hand, because the part itself only shows it above the page. */
  isCopy?: boolean;
  children: ReactNode;
};

/** A part in one state, to look at: nobody can use it, or get into it with the keyboard. */
export function State({ name, isCopy, children }: StateProps) {
  const part = useContext(PartName);
  return (
    <figure
      // A finger does not hover, so a phone would show the part at rest.
      className={`grid min-w-0 content-start gap-2 ${name === HOVER ? '[@media(hover:none)]:hidden' : ''}`}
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
  const hold = (box: HTMLDivElement | null) => {
    for (const element of box?.querySelectorAll(what) ?? []) element.classList.add(`is-${state}`);
  };
  return <div ref={hold}>{children}</div>;
}
