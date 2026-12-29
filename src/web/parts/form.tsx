import { Button } from '@vyoh/ui/button';
import { Field } from '@vyoh/ui/field';
import { useForm } from '@vyoh/ui/form';
import { useState } from 'react';
import * as z from 'zod/mini';

const guest = z.object({
  name: z.string().check(z.minLength(1, 'Fill in a name.')),
  email: z.email('This is not an e-mail address.'),
});

export function Example() {
  const [sent, setSent] = useState('');
  const form = useForm(guest, {
    texts: { unreadable: 'This cannot be read.', notSent: 'It was not sent. Try again.' },
    send: async ({ name }) => name,
    done: (name) => setSent(`${name} is on the list.`),
  });
  return (
    <form {...form.props} className="grid items-start gap-4 sm:grid-cols-2">
      <Field label="Name of the guest" autoComplete="off" {...form.field('name')} />
      <Field label="E-mail" autoComplete="off" {...form.field('email')} />
      <div className="flex items-center gap-4 sm:col-span-2">
        <Button type="submit" busy={form.isSending}>
          Add
        </Button>
        <output className="text-sm text-muted-foreground">{sent}</output>
      </div>
    </form>
  );
}
