import { useState } from 'react';

const CATEGORIES = [
  { name: 'Electronics', val: 150, share: 50 },
  { name: 'Furniture', val: 90, share: 30 },
  { name: 'Office Supplies', val: 60, share: 20 },
];

export function EditInteractionViz() {
  const [mode, setMode] = useState<'filter' | 'highlight'>('filter');
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold tracking-tight" style={{ color: 'var(--apple-decor)' }}>
            INTERACTIVE CHART · WEEK 03–04
          </span>
          <h4 className="text-base font-semibold">Edit Interaction: Filter vs Highlight</h4>
        </div>
        <button
          type="button"
          onClick={() => setMode((m) => (m === 'filter' ? 'highlight' : 'filter'))}
          className="apple-btn-outline px-3.5 py-1.5 text-xs font-medium cursor-pointer"
        >
          Mode: {mode.toUpperCase()}
        </button>
      </div>

      <div className="space-y-3">
        {CATEGORIES.map((c) => {
          const isActive = !selected || selected === c.name;
          const hidden = mode === 'filter' && selected !== null && selected !== c.name;
          const width = hidden ? 0 : c.share * 1.85;
          return (
            <button
              key={c.name}
              type="button"
              onClick={() => setSelected((prev) => (prev === c.name ? null : c.name))}
              className="block w-full text-left cursor-pointer transition-opacity"
              style={{ opacity: isActive ? 1 : 0.36 }}
            >
              <div className="flex justify-between text-sm">
                <span className="font-medium">{c.name}</span>
                <span className="tnum" style={{ color: 'var(--apple-muted)' }}>
                  {hidden ? '0k' : `${c.val}k`}
                </span>
              </div>
              <div
                className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: 'var(--apple-surface-raised)' }}
              >
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{ width: `${width}%`, backgroundColor: 'var(--apple-primary)' }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-xs" style={{ color: 'var(--apple-muted)' }}>
        คลิกเลือกแท่ง Category แล้วลองสลับโหมด <strong>FILTER</strong> (ซ่อนค่าที่ไม่เลือก) เทียบกับ{' '}
        <strong>HIGHLIGHT</strong> (จางค่าอื่นเพื่อเทียบสัดส่วน)
      </p>
    </div>
  );
}
