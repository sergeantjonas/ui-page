import { Button } from '@vyoh/ui/button';
import { Component, type ReactNode } from 'react';

// What shows in the place of the page.

export function NotFound() {
  return (
    <Instead title="Nothing here">
      <p className="text-lg text-muted-foreground">This address does not lead anywhere.</p>
      <p>
        <a href="/" className="font-medium underline underline-offset-4">
          Back to the start
        </a>
      </p>
    </Instead>
  );
}

/** For an error while React draws the page. `main.tsx` tells the server. */
export class Guard extends Component<{ children: ReactNode }, { isBroken: boolean }> {
  override state = { isBroken: false };

  static getDerivedStateFromError() {
    return { isBroken: true };
  }

  override render() {
    if (!this.state.isBroken) return this.props.children;
    return (
      <Instead title="This page does not work">
        <p role="alert" className="text-lg text-muted-foreground">
          Something went wrong. Trying again can help.
        </p>
        <Button className="self-start" onClick={() => location.reload()}>
          Try again
        </Button>
      </Instead>
    );
  }
}

function Instead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col justify-center gap-4 px-5 py-12 sm:px-8">
      <h1 className="text-4xl">{title}</h1>
      {children}
    </main>
  );
}
