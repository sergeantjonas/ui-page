import { Icon } from '@vyoh/ui/icon';
import { folderIcon } from '@vyoh/ui/icons';
import type { About } from '../about.ts';
import { Inside } from '../links.tsx';
import { State } from '../state.tsx';

export const about: About = {
  group: 'show',
  title: 'Icon',
  says: (
    <>
      A drawing beside a word, as large as that word and as thick as its letters. A screen reader
      hears only the word. <Inside to="/icons">Search all icons</Inside>
    </>
  ),
  withoutReact: 'The path of each drawing is a string in @vyoh/ui/icons.',
};

const invoices = (
  <>
    <Icon of={folderIcon} className="mr-[0.35em] text-muted-foreground" />
    Invoices
  </>
);
export const States = () => (
  <>
    <State name="In small text">
      <p className="text-sm">{invoices}</p>
    </State>
    <State name="In a heading">
      <h3 className="text-3xl">{invoices}</h3>
    </State>
  </>
);
