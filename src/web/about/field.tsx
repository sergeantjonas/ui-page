import { Field } from '@vyoh/ui/field';
import type { About } from '../about.ts';
import { Held, State } from '../state.tsx';

export const about: About = {
  group: 'press',
  title: 'Field',
  says: 'A line of text, a larger one, or a file. Its help and its error are read out with it.',
};

export const States = () => (
  <>
    <State name="With the focus">
      <Held in="focus-visible" what="input">
        <Field label="Name" defaultValue="Ann" />
      </Held>
    </State>
    <State name="Disabled">
      <Field label="Name" defaultValue="Ann" disabled />
    </State>
    <State name="A file with an error">
      <Field type="file" label="Receipt" error="This file is 6.2 MB, and the most is 5 MB." />
    </State>
    <State name="A file">
      <Field type="file" label="Receipt" hint="A photo or a PDF." />
    </State>
  </>
);
