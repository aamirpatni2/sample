import { useMemo, useState } from 'react';

// Simple parent gate (required for kids-category apps): a sum a small child can't read.
export function ParentGate({ onPass, onCancel }: { onPass: () => void; onCancel: () => void }) {
  const [a, b] = useMemo(() => [3 + Math.floor(Math.random() * 6), 4 + Math.floor(Math.random() * 5)], []);
  const answer = a + b;
  const options = useMemo(() => {
    const s = new Set([answer]);
    while (s.size < 4) s.add(answer + Math.floor(Math.random() * 7) - 3);
    return [...s].sort(() => Math.random() - 0.5);
  }, [answer]);
  const [wrong, setWrong] = useState(false);
  return (
    <div className="modal-bg" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>والدین کے لیے</h3>
        <p>آگے جانے کے لیے جواب دیں:</p>
        <div className="sum" dir="ltr">{a} + {b} = ?</div>
        <div className="gate-opts" dir="ltr">
          {options.map((o) => (
            <button key={o} className="btn" onClick={() => (o === answer ? onPass() : setWrong(true))}>{o}</button>
          ))}
        </div>
        {wrong && <p className="err">دوبارہ کوشش کریں</p>}
        <button className="btn ghost" onClick={onCancel}>واپس</button>
      </div>
    </div>
  );
}
