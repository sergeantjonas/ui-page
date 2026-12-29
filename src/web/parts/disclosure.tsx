import { Disclosure } from '@vyoh/ui/disclosure';

export function Example() {
  return (
    <div className="divide-y overflow-hidden rounded-lg border bg-card">
      <Disclosure summary="What does sending cost?">
        4 euro, and nothing from 50 euro on.
      </Disclosure>
      <Disclosure summary="Can I send it back?">Yes, within 30 days.</Disclosure>
    </div>
  );
}
