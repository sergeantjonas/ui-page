// What the page has to show, read from the package itself and not from the page.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const PACKAGE = join(ROOT, 'node_modules/@vyoh/ui');
/** No parts: for a build, for a test, and the drawings that `icon` draws. */
const NO_PART = ['vite', 'test', 'icons'];

const { exports } = JSON.parse(readFileSync(join(PACKAGE, 'package.json'), 'utf8'));
export const partsOfPackage = Object.keys(exports)
  .map((name) => name.slice(2))
  .filter((name) => !name.includes('.') && !name.includes('*') && !NO_PART.includes(name));

export const iconsOfPackage =
  readFileSync(join(PACKAGE, 'dist/icons.js'), 'utf8').match(/^export const \w+Icon\b/gm) ?? [];

export const looks = [join(PACKAGE, 'looks'), join(ROOT, 'src/web/looks')].flatMap((folder) =>
  readdirSync(folder)
    .filter((file) => file.endsWith('.css'))
    .map((file) => file.replace('.css', '')),
);

export const classesOfPackage = [
  ...new Set(readFileSync(join(PACKAGE, 'ui.css'), 'utf8').match(/\.ui-[\w-]+/g)),
];

/** The example of a part without its comments, or nothing when there is none. */
export function exampleOf(part: string): string {
  const file = join(ROOT, 'src/web/parts', `${part}.tsx`);
  if (!existsSync(file)) return '';
  return readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
}
