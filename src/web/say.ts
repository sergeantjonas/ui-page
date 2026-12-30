import { useLayoutEffect } from 'react';

/** Gives a text to a screen reader once it has stood for a moment, so not at every letter. */
export function useSay(text: string, say: (text: string) => void, pause: number): void {
  // Stops together with the drawing that takes the text away, and not a moment after it.
  useLayoutEffect(() => {
    const later = setTimeout(() => say(text), pause);
    return () => clearTimeout(later);
  }, [text, say, pause]);
}
