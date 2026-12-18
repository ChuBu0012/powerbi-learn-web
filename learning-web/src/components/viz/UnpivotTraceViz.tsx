import { useState } from 'react';

const PQ_STEPS = [
  {
    title: 'Step 1: Raw Pivot Table (Wide)',
    note: 'ข้อมูลดิบมี Header ซ้อน (Action, Drama) และช่องว่าง "" ในแถวหัวตาราง',
    headers: ['Col1', 'Action', '""', 'Drama', '""'],
    rows: [
      ['Year', 'PG', 'R', 'PG', 'R'],
      ['1994', '8.2', '8.9', '8.5', '9.3'],
    ],
  },
  {
    title: 'Step 2: Transpose + Replace "" → null',
    note: 'พลิกแกนแล้วเปลี่ยนช่องว่างเป็น null เพื่อเตรียมใช้ Fill Down',
    headers: ['Col1', 'Col2', '1994'],
    rows: [
      ['Action', 'PG', '8.2'],
      ['null', 'R', '8.9'],
      ['Drama', 'PG', '8.5'],
      ['null', 'R', '9.3'],
    ],
  },
  {
    title: 'Step 3: Fill Down + Rename',
    note: 'กด Transform → Fill → Down ที่คอลัมน์ Genre ค่า null จะถูกเติมด้วยชื่อหมวดด้านบน',
    headers: ['Genre', 'Rating', '1994'],
    rows: [
      ['Action', 'PG', '8.2'],
      ['Action', 'R', '8.9'],
      ['Drama', 'PG', '8.5'],
      ['Drama', 'R', '9.3'],
    ],
  },
  {
    title: 'Step 4: Unpivot Other Columns (Tidy)',
    note: 'เลือก Genre + Rating → Unpivot Other Columns ได้ตารางแนวตั้งพร้อมสร้างกราฟทันที',
    headers: ['Genre', 'Rating', 'Year', 'Score'],
    rows: [
      ['Action', 'PG', '1994', '8.2'],
      ['Action', 'R', '1994', '8.9'],
      ['Drama', 'PG', '1994', '8.5'],
      ['Drama', 'R', '1994', '9.3'],
    ],
  },
];

export function UnpivotTraceViz() {
  const [step, setStep] = useState(0);
  const current = PQ_STEPS[step];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold tracking-tight" style={{ color: 'var(--apple-decor)' }}>
            POWER QUERY TRACE · WEEK 09
          </span>
          <h4 className="text-base font-semibold">{current.title}</h4>
        </div>
        <div className="flex items-center gap-1.5">
          {PQ_STEPS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStep(idx)}
              className="h-7 w-7 rounded-full text-xs font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: idx === step ? 'var(--apple-primary)' : 'var(--apple-surface-raised)',
                color: idx === step ? '#ffffff' : 'var(--apple-muted)',
              }}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-3 text-sm" style={{ color: 'var(--apple-muted)' }}>
        {current.note}
      </p>

      <div className="overflow-x-auto rounded-[11px] border" style={{ borderColor: 'var(--apple-border)' }}>
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr style={{ backgroundColor: 'var(--apple-surface-raised)' }}>
              {current.headers.map((h, i) => (
                <th key={i} className="px-3 py-2 font-semibold" style={{ color: 'var(--apple-ink)' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {current.rows.map((r, rIdx) => (
              <tr
                key={rIdx}
                className="border-t"
                style={{
                  borderColor: 'var(--apple-border)',
                  backgroundColor: 'var(--apple-bg)',
                }}
              >
                {r.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="px-3 py-2 font-mono"
                    style={{
                      color: cell === 'null' ? 'var(--apple-decor)' : 'var(--apple-body)',
                      fontWeight: cell === 'null' ? 600 : 400,
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
