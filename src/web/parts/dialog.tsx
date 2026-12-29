import { Button } from '@vyoh/ui/button';
import { Dialog } from '@vyoh/ui/dialog';
import { useState } from 'react';

export function Example() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Cancel the order…
      </Button>
      <Dialog title="Cancel this order?" open={open} onClose={close}>
        <p>Ann gets her money back within three days.</p>
        <div className="ui-dialog-buttons">
          <Button variant="outline" onClick={close}>
            Keep it
          </Button>
          <Button variant="danger" onClick={close}>
            Cancel it
          </Button>
        </div>
      </Dialog>
    </>
  );
}
