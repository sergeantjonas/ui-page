// What the page says about `@vyoh/ui`, read from the package that is installed. So a new
// version brings its new parts, looks and sizes along, and nobody has to write them down.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { brotliCompressSync, constants } from 'node:zlib';
import { build, type Plugin } from 'vite';

const WEB = join(import.meta.dirname, '..');
const PACKAGE = join(WEB, '../../node_modules/@vyoh/ui');
/** Exports for a build and for a test, and the drawings of the icons. None is a part. */
const NO_PART = ['vite', 'test', 'icons'];
/** The looks in the order of the bar. One that is not here comes after them. */
const ORDER = [
  'platform',
  'neutral',
  'ebb',
  'nightjar',
  'lantern',
  'polder',
  'verso',
  'kitchen',
  'sounding',
  'slate',
  'newspaper',
  'loud',
];

const { version, exports } = JSON.parse(readFileSync(join(PACKAGE, 'package.json'), 'utf8'));
const parts = Object.keys(exports)
  .map((name) => name.slice(2))
  .filter((name) => !/[.*]/.test(name) && !NO_PART.includes(name));

const cssFilesIn = (folder: string) =>
  readdirSync(folder)
    .filter((file) => file.endsWith('.css'))
    .map((file) => ({ name: basename(file, '.css'), folder, file: join(folder, file) }));
const placeOf = (name: string) => (ORDER.includes(name) ? ORDER.indexOf(name) : ORDER.length);
const looks = [...cssFilesIn(join(PACKAGE, 'looks')), ...cssFilesIn(join(WEB, 'looks'))]
  .map((look) => ({ ...look, css: readFileSync(look.file, 'utf8') }))
  .toSorted((a, b) => placeOf(a.name) - placeOf(b.name));

/** The tests of the package do the same for their pictures. */
const withStates = (css: string) =>
  css.replace(/(?<!\\|\([\w-]+):(hover|active|focus-visible)(?![\w-])/g, ':is($&, .is-$1)');

const URLS = /url\(\s*(["']?)(?!data:|https?:|\/|#)([^"')]+)\1\s*\)/g;
const filesOf = ({ css, folder }: (typeof looks)[number]) =>
  [...css.matchAll(URLS)].map(([, , path = '']) => resolve(folder, path));

/** Compressed as our server does it, and without React. */
async function weigh(input: string, plugins: Plugin[] = []): Promise<number> {
  const built = await build({
    root: PACKAGE,
    configFile: false,
    logLevel: 'silent',
    plugins,
    build: {
      write: false,
      // As the plugin of the package has it, or Vite rewrites the colours.
      cssTarget: ['chrome123', 'firefox128', 'safari17.5'],
      rolldownOptions: {
        input,
        external: /^react(\/|$)/,
        preserveEntrySignatures: 'strict',
      },
    },
  });
  if (!('output' in built)) throw new Error('Vite built more than one thing.');
  const code = built.output.map((part) => (part.type === 'chunk' ? part.code : part.source));
  return brotliCompressSync(code.join(''), {
    params: { [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY },
  }).length;
}
const codeOf = (part: string) => join(PACKAGE, exports[`./${part}`].default);
const TOGETHER = 'all-parts';
const allParts: Plugin = {
  name: TOGETHER,
  resolveId: (id) => (id === TOGETHER ? id : undefined),
  load: (id) =>
    id === TOGETHER
      ? parts.map((part) => `export * from ${JSON.stringify(codeOf(part))};`).join('\n')
      : undefined,
};

async function weighAll() {
  const [script, styles, ...each] = await Promise.all([
    weigh(TOGETHER, [allParts]),
    weigh(join(PACKAGE, 'ui.css')),
    ...parts.map((part) => weigh(codeOf(part))),
  ]);
  return { script, styles, parts: Object.fromEntries(parts.map((part, i) => [part, each[i]])) };
}

/**
 * Turns on the look of the address before anything is drawn. It comes after `mode.js`, so
 * that a look with one mode wins from what someone chose. That choice stays in its cookie.
 */
const CHOOSE = `{
  const root = document.documentElement;
  const files = [...document.querySelectorAll('style[data-look]')];
  const asked = new URLSearchParams(location.search).get('look');
  const file = files.find((one) => one.dataset.look === asked) ?? files[0];
  file.media = 'all';
  root.dataset.look = file.dataset.look;
  const only = getComputedStyle(root).getPropertyValue('--only-mode').trim();
  if (only) root.dataset.mode = only;
}`;

const FACTS = 'virtual:facts';
/**
 * Every icon by its name, for the page that searches them. It is a copy, because a module
 * ends in one file: an `import()` of the package's own would bring all icons to the first
 * page too, which takes three of them for its switch.
 */
const ICONS = 'virtual:icons';

/**
 * Gives the page the module `virtual:facts`, and puts the file of each look in its head as
 * it is, turned off. A look that is rewritten to stand beside others, such as with its own
 * attribute, would not do here what it does in a project.
 */
export function facts(): Plugin {
  let sizes: Awaited<ReturnType<typeof weighAll>>;
  return {
    name: 'facts',
    async buildStart() {
      for (const part of parts) {
        for (const folder of ['parts', 'about']) {
          const file = join(WEB, folder, `${part}.tsx`);
          if (!existsSync(file)) this.error(`@vyoh/ui has \`${part}\`, and ${file} is not there.`);
        }
      }
      for (const { css, file } of looks) {
        if (/@import\b/.test(css)) this.error(`${file} imports a file, which the page cannot.`);
      }
      if (this.environment.mode === 'build') {
        for (const file of new Set(looks.flatMap(filesOf))) {
          this.emitFile({
            type: 'asset',
            name: basename(file),
            originalFileName: file,
            source: readFileSync(file),
          });
        }
      }
      sizes ??= await weighAll();
    },
    resolveId: (id) => (id === FACTS || id === ICONS ? `\0${id}` : undefined),
    async load(id) {
      if (id === `\0${ICONS}`) {
        const icons = Object.entries(await import(codeOf('icons')));
        // A browser reads this much faster as JSON than as code.
        return `export const icons = JSON.parse(${JSON.stringify(JSON.stringify(icons))});`;
      }
      if (id !== `\0${FACTS}`) return undefined;
      const all = { version, parts, sizes, looks: looks.map(({ name, css }) => ({ name, css })) };
      return Object.entries(all)
        .map(([name, value]) => `export const ${name} = ${JSON.stringify(value)};`)
        .join('\n');
    },
    transform(code, id) {
      return id.endsWith('/web/styles.css') ? { code: withStates(code), map: null } : undefined;
    },
    transformIndexHtml: {
      // Then the fonts have their names.
      order: 'post',
      handler: (_html, { bundle }) => {
        const addressOf = (file: string) => {
          // In development, where Vite serves the file from where it is.
          if (!bundle) return `/@fs${file}`;
          const built = Object.values(bundle).find(
            (one) => one.type === 'asset' && one.originalFileNames.includes(file),
          );
          if (!built) throw new Error(`The page has no ${file}, which a look asks for.`);
          return `/${built.fileName}`;
        };
        const search = Object.values(bundle ?? {}).find(
          (one) => one.type === 'chunk' && one.name === 'icon-search',
        );
        if (bundle && !search)
          throw new Error('The build has no file of icon-search.tsx, to ask for early.');
        // Otherwise the browser asks for it only after the script of the page has run.
        const early = `if (/^\\/icons\\/?$/.test(location.pathname)) {
  const link = document.createElement('link');
  link.rel = 'modulepreload';
  link.href = '/${search?.fileName}';
  document.head.append(link);
}`;
        return [
          ...(search ? [{ tag: 'script', children: early, injectTo: 'head' as const }] : []),
          ...looks.map(({ name, folder, css }) => ({
            tag: 'style',
            attrs: { 'data-look': name, media: 'not all' },
            children: withStates(css).replace(
              URLS,
              (_, _quote, path) => `url("${addressOf(resolve(folder, path))}")`,
            ),
            injectTo: 'head' as const,
          })),
          { tag: 'script', children: CHOOSE, injectTo: 'head' as const },
        ];
      },
    },
  };
}
