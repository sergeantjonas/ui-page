import { Button } from '@vyoh/ui/button';
import { Popover } from '@vyoh/ui/popover';

export function Example() {
  return (
    <Popover
      button={(props) => (
        <Button {...props} variant="outline">
          Where is it?
        </Button>
      )}
    >
      <p>It left Ghent this morning, and is on its way to Bruges.</p>
    </Popover>
  );
}
