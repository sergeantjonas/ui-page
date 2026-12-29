import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { exampleOf, partsOfPackage } from './package.ts';

/** Stands once in the layout of an app, and in no example. */
const IN_THE_PAGE = ['Messages'];
const page = readFileSync('src/web/page.tsx', 'utf8');

const uses = (code: string, name: string) => new RegExp(`<${name}\\b|\\b${name}\\(`).test(code);

test.each(partsOfPackage)('the example of %s uses all that the part exports', async (part) => {
  const names = Object.keys(await import(/* @vite-ignore */ `@vyoh/ui/${part}`));
  expect(names).not.toEqual([]);

  const missing = names.filter(
    (name) => !uses(IN_THE_PAGE.includes(name) ? page : exampleOf(part), name),
  );
  expect(missing).toEqual([]);
});
