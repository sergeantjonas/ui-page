# The look of the page

The page has no look of its own. It takes on the one that a visitor chooses, so everything
on it uses only the tokens of `@vyoh/ui`. It starts with the look of the platform's own
pages, whose answers are in `packages/ui/looks/platform.md` of
`github.com/sergeantjonas/platform`.

Most looks come from `@vyoh/ui`. They have only values and fonts, and a project can start
with any of them but Platform. Their answers are in `packages/ui/looks/` too. Neutral has
none, because it is there to be changed.

Two are made for this page, to show how far a look can go with rules of its own. No
project uses them. They have to pass the same check as a real one.

## Newspaper, in `src/web/looks/newspaper.css`

1. **For whom is it, and where do they use it?** For someone who reads, at a table.
2. **Which three words describe the feeling?** Printed, quiet, sharp.
3. **What is the only thing that may stand out?** The dark red of the one button.
4. **Dense or airy?** Airy, with thin lines between things in the place of boxes with a
   ground.
5. **Which fonts, and for what?** Newsreader, for everything.
6. **What should it not look like?** An app: no round corners, no shadows, no movement.

## Loud, in `src/web/looks/loud.css`

1. **For whom is it, and where do they use it?** For someone who walks past, on a phone.
2. **Which three words describe the feeling?** Bright, thick, playful.
3. **What is the only thing that may stand out?** Everything that can be pressed.
4. **Dense or airy?** Airy, with large buttons.
5. **Which fonts, and for what?** Bricolage Grotesque, for everything.
6. **What should it not look like?** A tool for work: no greys, no thin lines.
