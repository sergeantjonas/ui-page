import { Button } from '@vyoh/ui/button';
import { tell } from '@vyoh/ui/message';

// Where they appear stands once in the layout of the app: <Messages close="Close" />
export function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="outline" onClick={() => tell('Saved.')}>
        Save
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          tell('The order is gone.', { label: 'Undo', onClick: () => tell('It is back.') })
        }
      >
        Remove
      </Button>
    </div>
  );
}
