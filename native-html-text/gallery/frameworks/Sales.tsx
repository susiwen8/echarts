import { useMemo } from 'react';

export default function Sales({ amount }: { amount: number }) {
  const percent = useMemo(() => Math.round(amount / 10), [amount]);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 6,
      padding: '5px 8px', borderRadius: 8,
      background: '#dff3ff', color: '#075981',
      font: '600 12px/20px system-ui'
    }}>
      <b style={{fontSize: 16}}>{amount}</b>
      <span>{percent}%</span>
    </div>
  );
}
