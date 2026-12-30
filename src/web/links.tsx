import { Icon } from '@vyoh/ui/icon';
import { arrowUpRightIcon } from '@vyoh/ui/icons';
import type { ReactNode } from 'react';
import { useLook } from './looks.ts';

const LINK = 'text-foreground underline underline-offset-4';

/** To another site. */
export function Away({ to, children }: { to: string; children: string }) {
  const last = children.lastIndexOf(' ') + 1;
  return (
    <a href={to} className={LINK}>
      {children.slice(0, last)}
      {/* The arrow never stands alone on a line. */}
      <span className="whitespace-nowrap">
        {children.slice(last)}
        <Icon of={arrowUpRightIcon} className="-mr-[0.15em]" />
      </span>
    </a>
  );
}

type InsideProps = { to: string; hash?: string; className?: string; children: ReactNode };

/** To another page here, which opens in the look that shows. */
export function Inside({ to, hash = '', className = LINK, children }: InsideProps) {
  const { look } = useLook();
  return (
    <a href={`${to}?look=${look.name}${hash}`} className={className}>
      {children}
    </a>
  );
}
