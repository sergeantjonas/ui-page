import { IconButton } from '@vyoh/ui/icon-button';
import { ellipsisIcon, xIcon } from '@vyoh/ui/icons';

export function Example() {
  return (
    <div className="flex items-center gap-1">
      <p className="mr-auto">Order 40</p>
      <IconButton icon={ellipsisIcon} label="More" />
      <IconButton icon={xIcon} label="Close" />
    </div>
  );
}
