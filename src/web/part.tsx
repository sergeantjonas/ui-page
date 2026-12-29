import { parts, sizes } from 'virtual:facts';
import { Disclosure } from '@vyoh/ui/disclosure';
import { type ComponentType, type ReactNode, useRef, useState } from 'react';
import type { About } from './about.ts';
import type { Contrast } from './contrast.ts';
import { htmlOf } from './html.ts';
import { PartName } from './state.tsx';

const examples = import.meta.glob<{ Example: ComponentType }>('./parts/*.tsx', { eager: true });
const codes = import.meta.glob<string>('./parts/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const abouts = import.meta.glob<{ about: About; States?: ComponentType }>('./about/*.tsx', {
  eager: true,
});

/** Every part of the package. The build stops at one that has no files here. */
export const PARTS = parts.flatMap((name) => {
  const example = examples[`./parts/${name}.tsx`];
  const about = abouts[`./about/${name}.tsx`];
  const code = codes[`./parts/${name}.tsx`];
  return example && about && code ? [{ name, code: code.trim(), ...example, ...about }] : [];
});

export const kB = (bytes: number) => `${(bytes / 1000).toFixed(2)} kB`;
/** Rounded down, so that it never says 4.5 for something just below. */
const ratio = (value: number) => (Math.floor(value * 10) / 10).toFixed(1);

/** What stands in the HTML of a part. */
const inHtml = (box: Element, { isDrawnLater }: About) => [
  ...box.querySelectorAll(isDrawnLater ? '[data-copy]' : '[data-part]:not([inert])'),
];

type PartProps = (typeof PARTS)[number] & {
  contrast: Contrast | undefined;
  /** Stands in the place of the example, where the look has no use for the part. */
  instead?: ReactNode;
};

export function Part(props: PartProps) {
  const { name, about, code, Example, States, contrast, instead } = props;
  const box = useRef<HTMLDivElement>(null);
  const [html, setHtml] = useState('');
  return (
    <section
      id={name}
      aria-labelledby={`${name}-title`}
      className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 border-t pt-6"
    >
      <header className="grid gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 id={`${name}-title`} className="text-xl">
            <a href={`#${name}`} className="hover:underline">
              {about.title}
            </a>
          </h3>
          <dl className="flex flex-wrap gap-x-5 gap-y-1 font-figures text-sm">
            <Fact name="Size">{kB(sizes.parts[name] ?? 0)}</Fact>
            {contrast?.text !== undefined && (
              <Fact name="Text">
                {contrast.text === 'unknown' ? 'not measured' : ratio(contrast.text)}
              </Fact>
            )}
            {contrast?.edge !== undefined && <Fact name="Edge">{ratio(contrast.edge)}</Fact>}
          </dl>
        </div>
        <p className="max-w-prose text-pretty text-muted-foreground">{about.says}</p>
      </header>

      <div ref={box} className="overflow-hidden rounded-lg border bg-card">
        <div data-part={name} className="min-w-0 p-4 sm:p-6">
          {instead ?? <Example />}
        </div>
        {!instead && (
          <div className="border-t">
            <Disclosure
              summary={States ? 'Its states, and the code' : 'The code'}
              onToggle={({ currentTarget }) => {
                if (currentTarget.open && box.current) setHtml(htmlOf(inHtml(box.current, about)));
              }}
            >
              <div className="grid grid-cols-[minmax(0,1fr)] gap-6 py-2">
                {States && (
                  <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
                    <PartName value={name}>
                      <States />
                    </PartName>
                  </div>
                )}
                <div className="grid gap-2">
                  <h4 className="font-semibold">In React</h4>
                  <Code label={`${about.title} in React`}>{code}</Code>
                </div>
                <div className="grid gap-2">
                  <h4 className="font-semibold">As HTML, for Angular or no framework</h4>
                  <p className="max-w-prose text-sm text-muted-foreground">
                    The classes with <code>ui-</code> come from the package, and the others from
                    Tailwind. {about.withoutReact}
                  </p>
                  <Code label={`${about.title} as HTML`}>{html}</Code>
                </div>
              </div>
            </Disclosure>
          </div>
        )}
      </div>
    </section>
  );
}

function Fact({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex gap-1.5">
      <dt className="text-muted-foreground">{name}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function Code({ label, children }: { label: string; children: string }) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for a form.
    <pre
      role="group"
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: the keyboard has to get to what scrolls.
      tabIndex={0}
      className="max-h-96 overflow-auto font-mono text-[0.8125rem]/relaxed"
    >
      {children}
    </pre>
  );
}
