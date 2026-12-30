// The contrast of what is on the page, as the browser of the visitor shows it.

/** The lowest of each. A part without a field has no `edge`. */
export type Contrast = { text: number | 'unknown' | undefined; edge: number | undefined };

const canvas = document.createElement('canvas');
canvas.width = 1;
canvas.height = 1;
const context = canvas.getContext('2d', { willReadFrequently: true });

/** The luminance of colours on top of each other, some of which can be see-through. */
function luminance(colours: string[]): number {
  if (!context) throw new Error('This browser has no canvas to measure colours with.');
  for (const colour of ['white', ...colours]) {
    context.fillStyle = colour;
    context.fillRect(0, 0, 1, 1);
  }
  const [red = 0, green = 0, blue = 0] = [...context.getImageData(0, 0, 1, 1).data].map((value) => {
    const share = value / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

const known = new Map<string, number>();
function contrastOf(colour: string, grounds: string[]): number {
  const key = [...grounds, colour].join('|');
  const before = known.get(key);
  if (before !== undefined) return before;
  const a = luminance(grounds);
  const b = luminance([...grounds, colour]);
  const found = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  known.set(key, found);
  return found;
}

/** The same colour from end to end, as a button gets under the pointer. */
const FLAT = /^linear-gradient\((.+), \1\)$/;
/** Pictures of the parts themselves, which stand beside the words: an arrow and a shade. */
const BESIDE = '.ui-select, .ui-table-frame';

const isOpaque = (colour: string) => !/^rgba|\/|^transparent/.test(colour);

/**
 * What lies under an element, from the first colour that hides the rest, or nothing when that
 * is a picture. So words on a card can be measured in a look whose page has a gradient.
 */
function groundsOf(element: Element | null): string[] | undefined {
  const grounds: string[] = [];
  for (let one = element; one; one = one.parentElement) {
    const { backgroundColor, backgroundImage } = getComputedStyle(one);
    if (backgroundImage !== 'none' && !one.matches(BESIDE)) {
      const colour = FLAT.exec(backgroundImage)?.[1];
      if (!colour) return undefined;
      grounds.unshift(colour);
    }
    grounds.unshift(backgroundColor);
    if (grounds.some(isOpaque)) break;
  }
  return grounds;
}

const FIELDS = 'input:not([type="radio"], .ui-moment), textarea, select';
/** May be paler, or is not seen. The list of a select belongs to the browser. */
const LEFT_OUT = ':disabled, [aria-disabled="true"], .ui-only-read, option, svg';

function hasWords(element: Element): boolean {
  if (element.matches(FIELDS)) return !element.matches('.ui-checkbox');
  return [...element.childNodes].some(
    (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
  );
}

const lowest = (values: number[]) => (values.length > 0 ? Math.min(...values) : undefined);

function measure(boxes: Element[]): Contrast {
  const texts: number[] = [];
  const edges: number[] = [];
  let isUnknown = false;
  const add = (to: number[], colour: string, grounds: string[] | undefined) => {
    if (grounds) to.push(contrastOf(colour, grounds));
    else isUnknown = true;
  };
  for (const element of boxes.flatMap((box) => [...box.querySelectorAll('*')])) {
    if (element.closest(LEFT_OUT)) continue;
    if (hasWords(element)) {
      const grounds = groundsOf(element);
      add(texts, getComputedStyle(element).color, grounds);
      if (element.matches('[placeholder]')) {
        add(texts, getComputedStyle(element, '::placeholder').color, grounds);
      }
    }
    if (element.matches(FIELDS)) {
      // The lower one, because a look can leave the other three out.
      const { borderBottomColor } = getComputedStyle(element);
      add(edges, borderBottomColor, groundsOf(element.parentElement));
    }
  }
  return { text: isUnknown ? 'unknown' : lowest(texts), edge: lowest(edges) };
}

/** Of each part, in its example and its states: every element with `data-part`. */
export function measureParts(): Record<string, Contrast> {
  const { dataset } = document.documentElement;
  dataset.measuring = '';
  const boxes = Map.groupBy(
    document.querySelectorAll<HTMLElement>('[data-part]'),
    (box) => box.dataset.part ?? '',
  );
  const all = Object.fromEntries([...boxes].map(([part, boxes]) => [part, measure(boxes)]));
  delete dataset.measuring;
  return all;
}
