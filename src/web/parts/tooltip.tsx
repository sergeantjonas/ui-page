import { Button } from '@vyoh/ui/button';
import { Tooltip } from '@vyoh/ui/tooltip';

export function Example() {
  return (
    <Tooltip text="Goes for good in 30 days">
      {(props) => (
        <Button {...props} variant="outline">
          Move to the bin
        </Button>
      )}
    </Tooltip>
  );
}
