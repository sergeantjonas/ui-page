import { Bar, Bars } from '@vyoh/ui/bars';

export function Example() {
  return (
    <div className="grid gap-6">
      <Bars
        label="Orders of this week"
        bars={[
          { label: 'Mon', value: 14, text: '14' },
          { label: 'Tue', value: 22, text: '22' },
          { label: 'Wed', value: 9, text: '9, late', state: 'warning' },
          { label: 'Thu', value: null, text: 'closed', state: 'danger' },
          { label: 'Fri', value: 31, text: '31' },
        ]}
      />
      <div className="grid gap-2 text-sm">
        <p>71 of 256 boxes are full</p>
        <Bar value={71} max={256} />
      </div>
    </div>
  );
}
