import { Checkbox } from '@vyoh/ui/checkbox';

export function Example() {
  return (
    <div className="grid gap-2">
      <Checkbox label="Wrap it as a present" defaultChecked />
      <Checkbox label="Leave it with the neighbours" hint="Only when nobody is at home." />
    </div>
  );
}
