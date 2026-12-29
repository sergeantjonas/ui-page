import { Select } from '@vyoh/ui/select';

export function Example() {
  return (
    <Select label="Deliver" name="deliver" defaultValue="tomorrow" className="max-w-xs">
      <option value="today">Today</option>
      <option value="tomorrow">Tomorrow</option>
      <option value="pickup" disabled>
        Pick up, not this week
      </option>
    </Select>
  );
}
