import AxeBuilder from '@axe-core/playwright';
import { expect, type Locator, type Page, type Response, test } from '@playwright/test';
import { aArrowDownIcon, plusIcon, xIcon } from '@vyoh/ui/icons';
import { checkLook } from '@vyoh/ui/test';
import { classesOfPackage, iconsOfPackage, looks, partsOfPackage } from './package.ts';

const lookSwitch = (page: Page) => page.getByRole('group', { name: 'Look', exact: true });
/** The one in the bar, or on a phone the one below the first text. */
const modeSwitch = (page: Page) =>
  page.getByRole('group', { name: 'Light or dark', exact: true }).filter({ visible: true });
const partOf = (page: Page, name: string) => page.locator(`section[id="${name}"]`);
const exampleOf = (page: Page, name: string) =>
  partOf(page, name).locator(`[data-part="${name}"]:not([inert])`);

const titleOf = (look: string) => look.charAt(0).toUpperCase() + look.slice(1);

/** With the numbers, which come after the page. */
async function openPage(page: Page, look?: string): Promise<void> {
  await page.goto(look ? `/?look=${look}` : '/');
  await expect(factOf(page, 'button', 'Text')).toBeVisible();
}

const factOf = (page: Page, part: string, fact: string) =>
  partOf(page, part).locator('dl > div', { has: page.getByText(fact, { exact: true }) });

/** What stands at the top of each part, such as `{ button: { Size: '0.18 kB', Text: '4.8' } }`. */
const factsOf = (page: Page) =>
  page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll('section[id]')].map((part) => [
        part.id,
        Object.fromEntries(
          [...part.querySelectorAll('dl > div')].map((fact) => [
            fact.querySelector('dt')?.textContent,
            fact.querySelector('dd')?.textContent,
          ]),
        ),
      ]),
    ),
  );

const FIELDS = 'input:not([type="radio"], .ui-moment), textarea, select';

async function expectNoErrors(page: Page): Promise<void> {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => ({ id, at: nodes.map(({ html }) => html) }))).toEqual(
    [],
  );
}

const tooWide = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

/** Opens every row, gives the form its errors, and shows a message that stays. */
async function openAll(page: Page): Promise<void> {
  await page.locator('details').evaluateAll((rows) => {
    for (const row of rows) if (row instanceof HTMLDetailsElement) row.open = true;
  });
  await exampleOf(page, 'form').getByRole('button').click();
  await expect(page.getByText('Fill in a name.').first()).toBeVisible();
  await exampleOf(page, 'message').getByRole('button', { name: 'Remove' }).click();
  await expect(page.locator('.ui-message:not([data-copy] *)')).toBeVisible();
}

/** What a part shows above the page, one at a time. */
const LAYERS: { part: string; open: (part: Locator) => Promise<void>; layer: string }[] = [
  { part: 'popover', open: (part) => part.getByRole('button').click(), layer: '.ui-popover' },
  { part: 'tooltip', open: (part) => part.getByRole('button').focus(), layer: '.ui-tooltip' },
  { part: 'dialog', open: (part) => part.getByRole('button').first().click(), layer: '.ui-dialog' },
];

test('asks again in the example of an answer that did not come', async ({ page }) => {
  await openPage(page);
  const example = exampleOf(page, 'no-answer');
  const heading = example.getByRole('heading', { name: 'Order 40' });

  await example.getByRole('button', { name: 'Ask for it' }).press('Enter');
  await expect(heading).toBeFocused();
  await expect(example.getByRole('alert')).toHaveText('The server did not answer.');
  await expectNoErrors(page);

  await example.getByRole('button', { name: 'Try again' }).press('Enter');
  await expect(example.getByText('Two tins of green tea')).toBeVisible();
  await expect(heading).toBeFocused();
});

test('goes back to now in the example of the moment, and keeps the focus', async ({ page }) => {
  await openPage(page);
  const example = exampleOf(page, 'moment');
  const slider = example.getByRole('slider', { name: 'Moment on both graphs' });
  const back = example.getByRole('button', { name: 'Back to now' });
  await slider.press('Home');
  await expect(slider).toHaveAttribute('aria-valuetext', '0:00 to 1:00');

  await back.press('Enter');
  await expect(back).toBeDisabled();
  await expect(slider).toBeFocused();
  await expect(slider).toHaveAttribute('aria-valuetext', 'Now');

  // After a click the arrow keys stay with the page.
  await example.locator('.ui-lines').first().click();
  await back.click();
  await expect(back).toBeDisabled();
  await expect(slider).not.toBeFocused();
});

test('shows every part of the package', async ({ page }) => {
  await openPage(page);

  const shown = await page.locator('section[id]').evaluateAll((all) => all.map((part) => part.id));
  expect(shown.toSorted()).toEqual(partsOfPackage.toSorted());
  for (const part of partsOfPackage) {
    await expect(exampleOf(page, part), part).toBeVisible();
    expect(await exampleOf(page, part).locator('*').count(), part).toBeGreaterThan(0);
  }
});

test('has every class of the package on a real part', async ({ page }) => {
  await openPage(page);
  const seen = new Set<string>();
  const look = async () => {
    const found = await page.evaluate(
      (names) =>
        names.filter((name) =>
          [...document.querySelectorAll(name)].some((one) => !one.closest('[data-copy]')),
        ),
      classesOfPackage,
    );
    for (const name of found) seen.add(name);
  };

  await look();
  await openAll(page);
  await look();
  await exampleOf(page, 'dialog').getByRole('button').first().click();
  await look();

  expect(classesOfPackage.length).toBeGreaterThan(10);
  expect(classesOfPackage.filter((name) => !seen.has(name))).toEqual([]);
});

test('offers every look', async ({ page }) => {
  await openPage(page);

  const names = await lookSwitch(page).getByRole('radio').count();
  expect(names).toBe(looks.length);
  for (const look of looks) {
    await expect(lookSwitch(page).getByRole('radio', { name: titleOf(look) })).toBeAttached();
  }
});

/** Whether all of the chosen name is within the row of names, which scrolls. */
const isChosenInView = (page: Page) =>
  lookSwitch(page).evaluate((names) => {
    const name = names.querySelector('label:has(:checked)')?.getBoundingClientRect();
    const row = names.parentElement?.getBoundingClientRect();
    return name && row && name.left >= row.left && name.right <= row.right;
  });

test('keeps the chosen name in view, also on a phone', async ({ page }) => {
  test.slow();
  await page.setViewportSize({ width: 390, height: 800 });
  for (const look of looks) {
    await openPage(page, look);
    await page.evaluate(() => document.fonts.ready);
    await expect.poll(() => isChosenInView(page), look).toBe(true);
  }
  for (const look of looks) {
    await lookSwitch(page)
      .getByRole('radio', { name: titleOf(look) })
      .check();
    await page.evaluate(() => document.fonts.ready);
    await expect.poll(() => isChosenInView(page), `${look}, after a switch`).toBe(true);
  }
});

for (const look of looks) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test.describe(`${look}, ${colorScheme}`, () => {
      // Colours that fade in are paler, and axe would measure those.
      test.use({ colorScheme, contextOptions: { reducedMotion: 'reduce' } });

      test('can be read, also with everything open', async ({ page }) => {
        // It looks at the whole page five times, which takes GitHub's machine about 30 seconds.
        test.slow();
        const errors: string[] = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await openPage(page, look);
        await expect(lookSwitch(page).getByRole('radio', { name: titleOf(look) })).toBeChecked();

        const isHeld = await page.evaluate(
          () => getComputedStyle(document.documentElement).getPropertyValue('--only-mode') !== '',
        );
        for (const [part, { Size, Text, Edge }] of Object.entries(await factsOf(page))) {
          expect(Number.parseFloat(Size ?? ''), `the size of ${part}`).toBeGreaterThan(0);
          // The page says in its place why there is no switch.
          if (part === 'mode-switch' && isHeld) continue;
          expect(Number(Text), `the text of ${part}`).toBeGreaterThanOrEqual(4.5);
          const hasField = await exampleOf(page, part).locator(FIELDS).count();
          if (hasField) expect(Number(Edge), `the edge of ${part}`).toBeGreaterThanOrEqual(3);
        }
        expect(await checkLook(page)).toEqual([]);
        await expectNoErrors(page);
        await openAll(page);
        await expectNoErrors(page);
        for (const { part, open, layer } of LAYERS) {
          await open(exampleOf(page, part));
          await expect(
            page.locator(`${layer}:not([data-copy] *)`).filter({ visible: true }),
          ).toHaveCount(1);
          await expectNoErrors(page);
          await page.keyboard.press('Escape');
        }
        expect(errors).toEqual([]);
      });

      test('fits the window, also a narrow one', async ({ page }) => {
        await openPage(page, look);
        await openAll(page);
        expect(await tooWide(page)).toBe(0);

        await page.setViewportSize({ width: 320, height: 640 });
        expect(await tooWide(page)).toBe(0);
      });
    });
  }
}

test('gives the same numbers after a switch as on a fresh page', async ({ page }) => {
  test.slow();
  const fresh: Record<string, unknown> = {};
  for (const look of looks) {
    await openPage(page, look);
    fresh[look] = await factsOf(page);
  }
  expect(fresh.loud).not.toEqual(fresh.neutral);

  for (const look of looks) {
    await lookSwitch(page)
      .getByRole('radio', { name: titleOf(look) })
      .check();
    await expect.poll(() => factsOf(page)).toEqual(fresh[look]);
  }
});

test('puts the look in the address, and takes it from there', async ({ page }) => {
  await openPage(page);
  await expect(lookSwitch(page).getByRole('radio', { name: 'Platform' })).toBeChecked();

  await lookSwitch(page).getByRole('radio', { name: 'Newspaper' }).check();
  await expect(page).toHaveURL(/\?look=newspaper$/);
  await expect(page.locator('html')).toHaveCSS('font-family', /Newsreader/);

  await page.reload();
  await expect(lookSwitch(page).getByRole('radio', { name: 'Newspaper' })).toBeChecked();
  await expect(page.locator('html')).toHaveCSS('font-family', /Newsreader/);

  await page.goto('/?look=nothing');
  await expect(lookSwitch(page).getByRole('radio', { name: 'Platform' })).toBeChecked();
});

test('goes back to the look that the address names', async ({ page }) => {
  await openPage(page, 'loud');
  await partOf(page, 'table').getByRole('link', { name: 'Table', exact: true }).click();
  await expect(page).toHaveURL(/#table$/);
  await lookSwitch(page).getByRole('radio', { name: 'Neutral' }).check();

  await page.goBack();
  await expect(page).toHaveURL(/\?look=loud$/);
  await expect(lookSwitch(page).getByRole('radio', { name: 'Loud' })).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-look', 'loud');
});

for (const look of looks) {
  test(`opens at the part that a link names, below the bar, in ${look}`, async ({ page }) => {
    // Comes late, and is then as large as before or not.
    await page.route('**/*.woff2', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await route.continue();
    });
    await page.goto(`/?look=${look}#table`);
    await expect(factOf(page, 'button', 'Text')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    const bar = page.locator('div.sticky');
    const heading = page.getByRole('heading', { name: 'Table', exact: true });
    await expect(heading).toBeInViewport();
    await expect
      .poll(async () => {
        const [above, below] = await Promise.all([bar.boundingBox(), heading.boundingBox()]);
        return above && below && below.y >= above.y + above.height;
      })
      .toBe(true);
  });
}

test('brings back only the order that is undone', async ({ page }) => {
  await openPage(page);
  const orders = page.getByRole('region', { name: 'Open orders' });
  for (const name of ['Ann', 'Ben']) {
    await orders.getByRole('button', { name: `Cancel the order of ${name}` }).click();
    await page.getByRole('button', { name: 'Cancel the order', exact: true }).click();
    await expect(orders.getByRole('rowheader', { name })).toHaveCount(0);
  }

  const message = page.getByRole('listitem').filter({ hasText: 'The order of Ann is cancelled.' });
  await message.getByRole('button', { name: 'Undo' }).click();
  await expect(orders.getByRole('rowheader', { name: 'Ann' })).toBeVisible();
  await expect(orders.getByRole('rowheader', { name: 'Ben' })).toHaveCount(0);
});

test('loads only the fonts of the look that shows', async ({ page }) => {
  const fonts: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'font') fonts.push(request.url());
  });
  await openPage(page, 'neutral');
  expect(fonts).toEqual([]);

  await lookSwitch(page).getByRole('radio', { name: 'Loud' }).check();
  await expect.poll(() => fonts.length).toBe(1);
  expect(fonts[0]).toContain('bricolage');
});

test('holds a look with one mode in it, and gives the choice back', async ({ page, context }) => {
  const cookie = async () => (await context.cookies()).find(({ name }) => name === 'vyoh-mode');

  await openPage(page, 'platform');
  await modeSwitch(page).getByRole('radio', { name: 'Light' }).check();
  await openPage(page, 'lantern');
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
  await expect(page.getByText('Lantern is only dark. It is one lamp')).toHaveCount(2);
  await expect(modeSwitch(page)).toHaveCount(0);
  expect(await checkLook(page)).toEqual([]);

  await lookSwitch(page).getByRole('radio', { name: 'Loud' }).check();
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'light');
  expect((await cookie())?.value).toBe('light');
  const inLight = await factsOf(page);
  await modeSwitch(page).first().getByRole('radio', { name: 'Dark' }).check();
  await expect.poll(() => factsOf(page)).not.toEqual(inLight);
});

test('shows the code of a part, and HTML without the names that React makes', async ({ page }) => {
  await openPage(page);
  const field = partOf(page, 'field');
  await field.locator('summary').click();

  await expect(field.getByRole('group', { name: 'Field in React' })).toContainText(
    "import { Field, TextArea } from '@vyoh/ui/field';",
  );
  const html = field.getByRole('group', { name: 'Field as HTML' });
  await expect(html).toContainText('<label class="ui-field-label" for="id-1">');
  await expect(html).not.toContainText('_r_');

  await partOf(page, 'icon').locator('summary').click();
  await expect(partOf(page, 'icon').getByRole('group', { name: 'Icon as HTML' })).toContainText(
    `<path d="${plusIcon}"></path>`,
  );

  // These two are on the page only while they show.
  for (const [part, title, name] of [
    ['dialog', 'Dialog', 'ui-dialog-title'],
    ['message', 'Message', 'ui-message'],
  ] as const) {
    await partOf(page, part).locator('summary').click();
    const html = partOf(page, part).getByRole('group', { name: `${title} as HTML` });
    await expect(html).toContainText(`class="${name}"`);
  }
});

test('leads to a part from the list', async ({ page, isMobile }) => {
  await openPage(page);
  const list = page.getByRole('navigation', { name: 'Parts' });
  if (isMobile) await list.getByText(`All ${partsOfPackage.length} parts`).click();
  await list.getByRole('link', { name: 'Table' }).filter({ visible: true }).click();

  await expect(page.getByRole('heading', { name: 'Table', exact: true })).toBeInViewport();
  if (isMobile) await expect(list.getByRole('link', { name: 'Table' })).toBeHidden();
});

/** Of the icons that the search leaves. */
const namesOf = (page: Page) =>
  page.getByRole('list', { name: 'Icons' }).getByRole('listitem').allTextContents();

test('searches all icons, on a page of their own', async ({ page }) => {
  const loaded: string[] = [];
  const scripts: Promise<string>[] = [];
  const keep = (response: Response) => {
    if (response.url().endsWith('.js')) scripts.push(response.text());
  };
  page.on('response', keep);
  page.on('request', (request) => loaded.push(new URL(request.url()).pathname));
  const isAll = (path: string) => path.includes('icon-search');
  await openPage(page, 'newspaper');
  await page.waitForLoadState('networkidle');
  expect(loaded.filter(isAll)).toEqual([]);
  // Nor in another file: this one is on no page but that of the icons.
  page.off('response', keep);
  const first = (await Promise.all(scripts)).join('');
  expect(first).toContain(xIcon);
  expect(first).not.toContain(aArrowDownIcon);
  const early = page.locator('link[rel="modulepreload"][href*="icon-search"]');
  await expect(early).toHaveCount(0);

  await partOf(page, 'icon').getByRole('link', { name: 'Search all icons' }).click();
  await expect(page).toHaveURL(/\/icons\?look=newspaper$/);
  await expect(page).toHaveTitle('All icons of the shared parts of vyoh.gg');
  const field = page.getByRole('searchbox', { name: 'Search by name' });
  await expect(page.getByRole('status').first()).toHaveText(
    `${iconsOfPackage.length.toLocaleString('en')} icons`,
  );
  expect(loaded.filter(isAll)).toHaveLength(1);
  await expect(early).toHaveCount(1);

  // As Lucide writes it, and as a project imports it, also before the last letter.
  for (const asked of ['arrow-up-right', 'arrowUpRightIco', 'arrowUpRightIcon']) {
    await field.fill('');
    await field.fill(asked);
    await expect.poll(async () => (await namesOf(page))[0]).toBe('arrowUpRightIcon');
  }
  await field.fill('letter-i');
  await expect.poll(async () => (await namesOf(page))[0]).toBe('letterIIcon');
  await field.fill('x');
  await expect.poll(async () => (await namesOf(page))[0]).toBe('xIcon');
  await field.fill('no such icon');
  await expect(page.getByText('No icon has this in its name.')).toBeVisible();

  await page.getByRole('link', { name: 'The parts' }).click();
  await expect(page).toHaveURL(/\/\?look=newspaper#icon$/);
});

test('has an arrow after a link to another site, on the line of its last word', async ({
  page,
}) => {
  await openPage(page);
  const link = page.getByRole('link', { name: 'the parts', exact: true });
  const last = link.locator('span', { has: page.locator('.ui-icon') });
  await expect(last).toHaveText('parts');
  await expect(last).toHaveCSS('white-space', 'nowrap');
});

test('reads out that the icons are under way, and how many there are after a pause', async ({
  page,
}) => {
  const { promise: held, resolve: letGo } = Promise.withResolvers<void>();
  await page.route('**/icon-search*.js', async (route) => {
    await held;
    await route.continue();
  });
  // Safari's engine has not loaded the page before the file that is held.
  await page.goto('/icons', { waitUntil: 'commit' });
  const said = page.getByRole('status').first();
  await expect(said).toHaveText('Getting the icons…');
  letGo();
  await expect(said).toHaveText(/^[\d,]+ icons$/);

  const all = await said.evaluateHandle((element) => {
    const texts: (string | null)[] = [];
    new MutationObserver(() => texts.push(element.textContent)).observe(element, {
      characterData: true,
      childList: true,
      subtree: true,
    });
    return texts;
  });
  await page.getByRole('searchbox').pressSequentially('letter-i', { delay: 30 });
  await expect(said).toHaveText(/^\d+ icons for letter-i$/);
  expect(await all.jsonValue()).toHaveLength(1);
});

test('shows more icons near the end of the list', async ({ page }) => {
  await page.goto('/icons');
  const icons = page.getByRole('list', { name: 'Icons' }).getByRole('listitem');
  await expect(icons).toHaveCount(240);
  await icons.last().scrollIntoViewIfNeeded();
  await expect.poll(() => icons.count()).toBeGreaterThan(240);
});

for (const look of looks) {
  test(`has a page of icons that can be read and fits, in ${look}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(`/icons?look=${look}`);
      await expect(page.getByRole('list', { name: 'Icons' })).toBeVisible();
      expect(await tooWide(page)).toBe(0);
      expect(await checkLook(page)).toEqual([]);
      await expectNoErrors(page);
    }
  });
}

test('keeps the ring in the choice of a look after an arrow key', async ({ page }) => {
  await openPage(page);
  await lookSwitch(page).getByRole('radio', { name: 'Platform' }).focus();
  await page.keyboard.press('ArrowRight');
  const next = lookSwitch(page).getByRole('radio', { name: 'Neutral' });
  await expect(next).toBeFocused();
  await expect(next).toHaveCSS('outline-style', 'solid');
});

test('says so on an address that leads nowhere', async ({ page }) => {
  await page.goto('/nothing-here');

  await expect(page.getByRole('heading', { name: 'Nothing here' })).toBeVisible();
  await expectNoErrors(page);
});

test('says so when the page itself breaks, and tells the server', async ({ page }) => {
  await page.addInitScript(() => {
    Intl.DateTimeFormat.prototype.formatToParts = () => {
      throw new Error('broken on purpose');
    };
    // Something that the page needs while React draws it.
    Array.prototype.toSorted = () => {
      throw new Error('broken on purpose');
    };
  });
  const told = page.waitForRequest('**/api/page-errors');
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'This page does not work' })).toBeVisible();
  await told;
  await expectNoErrors(page);
});
