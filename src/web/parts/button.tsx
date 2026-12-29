import { Button } from '@vyoh/ui/button';

export function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Save</Button>
      <Button variant="outline">Check again</Button>
      <Button variant="quiet">Cancel</Button>
      <Button variant="danger">Delete</Button>
    </div>
  );
}
