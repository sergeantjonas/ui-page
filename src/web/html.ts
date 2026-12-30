/** Without a closing tag. */
const EMPTY = /^<(input|br|img|hr)\b/;

/** What the browser has, with a line for each tag. It is the same for every framework. */
export function htmlOf(boxes: Element[]): string {
  const names = new Map<string, string>();
  const all = boxes.map((box) => box.innerHTML).join('\n');
  const html = all.replace(/_r_\w+?_/g, (id) => {
    // React makes these. A page of someone else gives its own.
    const name = names.get(id) ?? `id-${names.size + 1}`;
    names.set(id, name);
    return name;
  });
  let depth = 0;
  const lines: string[] = [];
  for (const [piece] of html.matchAll(/<[^>]+>|[^<]+/g)) {
    const line = piece.trim();
    if (!line) continue;
    if (line.startsWith('</')) depth -= 1;
    lines.push('  '.repeat(depth) + line);
    if (line.startsWith('<') && !line.startsWith('</') && !EMPTY.test(line)) depth += 1;
  }
  // An element with nothing in it stays on its line, such as the path of an icon.
  return lines.join('\n').replace(/(<([\w-]+)[^>]*>)\n\s*<\/\2>/g, '$1</$2>');
}
