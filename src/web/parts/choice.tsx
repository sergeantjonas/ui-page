import { Choice } from '@vyoh/ui/choice';
import { useState } from 'react';

const PERIODS = [
  { value: 'day', text: 'Day' },
  { value: 'week', text: 'Week' },
  { value: 'month', text: 'Month' },
] as const;
const ORDERS = { day: 14, week: 76, month: 312 };

export function Example() {
  const [period, setPeriod] = useState<keyof typeof ORDERS>('week');
  return (
    <div className="grid justify-items-start gap-3 text-sm">
      <Choice label="Period" options={PERIODS} value={period} onChange={setPeriod} />
      <output>{ORDERS[period]} orders</output>
    </div>
  );
}
