import { Button } from '@vyoh/ui/button';
import { Icon } from '@vyoh/ui/icon';
import { folderIcon, plusIcon } from '@vyoh/ui/icons';

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
      <Button>
        <Icon of={plusIcon} />
        Add
      </Button>
      <p>
        <Icon of={folderIcon} className="mr-[0.35em] text-muted-foreground" />
        Invoices
      </p>
    </div>
  );
}
