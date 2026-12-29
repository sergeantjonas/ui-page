import { Field, TextArea } from '@vyoh/ui/field';

export function Example() {
  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      <Field label="Name" defaultValue="Ann" autoComplete="off" />
      <Field
        label="Postcode"
        hint="Four figures."
        defaultValue="90"
        error="This has only two figures."
      />
      <TextArea label="A note for the driver" rows={2} className="sm:col-span-2" />
    </div>
  );
}
