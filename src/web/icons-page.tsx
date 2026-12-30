import { Icon } from '@vyoh/ui/icon';
import { chevronLeftIcon } from '@vyoh/ui/icons';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Frame } from './frame.tsx';
import { Away, Inside } from './links.tsx';
import { useSay } from './say.ts';

// Together they are about as heavy as all other scripts, so only this page gets them. A
// script in its head asks for them early (`build/facts.ts`).
const IconSearch = lazy(() => import('./icon-search.tsx'));

const GETTING = 'Getting the icons…';
function Getting({ say }: { say: (text: string) => void }) {
  // React keeps this up for 300 ms, also when the icons come at once.
  useSay(GETTING, say, 500);
  return <p className="min-h-dvh text-muted-foreground">{GETTING}</p>;
}

export function IconsPage() {
  const [said, setSaid] = useState('');
  useEffect(() => {
    document.title = 'All icons of the shared parts of vyoh.gg';
  }, []);
  return (
    <Frame
      title="All icons"
      above={
        <Inside
          to="/"
          hash="#icon"
          className="inline-flex items-center gap-1 max-lg:min-h-11 justify-self-start text-sm text-muted-foreground hover:text-foreground hover:underline"
        >
          <Icon of={chevronLeftIcon} />
          The parts
        </Inside>
      }
      says={
        <>
          These are the drawings of <Away to="https://lucide.dev/icons">Lucide</Away>, under the
          names that a project imports from @vyoh/ui/icons. A project gets only the ones that it
          uses.
        </>
      }
    >
      {/* Here from the start, because a screen reader reads only what changes in it. */}
      <p role="status" className="ui-only-read">
        {said}
      </p>
      <Suspense fallback={<Getting say={setSaid} />}>
        <IconSearch say={setSaid} />
      </Suspense>
    </Frame>
  );
}
